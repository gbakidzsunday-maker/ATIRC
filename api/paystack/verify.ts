/// <reference types="node" />

interface VerifyRequest {
  method?: string;
  body?: unknown;
}

interface VerifyResponse {
  status: (code: number) => VerifyResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

const REFERENCE_PATTERN = /^[A-Za-z0-9._-]{6,100}$/;

export default async function handler(req: VerifyRequest, res: VerifyResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ verified: false, error: 'Method not allowed.' });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY?.trim();
  if (!secretKey) {
    return res.status(503).json({
      verified: false,
      error: 'Server payment verification is not configured (missing PAYSTACK_SECRET_KEY).',
    });
  }

  let body: { reference?: unknown; expectedAmountKobo?: unknown } = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as typeof body;
    } catch {
      return res.status(400).json({ verified: false, error: 'Invalid JSON request body.' });
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body as typeof body;
  }

  const reference = typeof body.reference === 'string' ? body.reference.trim() : '';
  const expectedAmountKobo =
    typeof body.expectedAmountKobo === 'number' && Number.isFinite(body.expectedAmountKobo)
      ? Math.round(body.expectedAmountKobo)
      : -1;

  if (!REFERENCE_PATTERN.test(reference)) {
    return res.status(400).json({ verified: false, error: 'Invalid payment reference format.' });
  }

  if (expectedAmountKobo <= 0) {
    return res.status(400).json({ verified: false, error: 'Invalid expected payment amount.' });
  }

  try {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${secretKey}`,
          Accept: 'application/json',
        },
      }
    );

    const payload = (await response.json()) as {
      status?: boolean;
      message?: string;
      data?: {
        status?: string;
        reference?: string;
        amount?: number;
        currency?: string;
        channel?: string;
        paid_at?: string;
      };
    };

    if (!response.ok || !payload.status || !payload.data) {
      return res.status(402).json({
        verified: false,
        error: payload.message || 'Unable to verify Paystack transaction.',
      });
    }

    const tx = payload.data;
    if (tx.status !== 'success') {
      return res.status(402).json({
        verified: false,
        error: `Transaction status is ${tx.status ?? 'unknown'}.`,
      });
    }

    if (tx.currency !== 'NGN' || typeof tx.amount !== 'number' || tx.amount < expectedAmountKobo) {
      return res.status(400).json({
        verified: false,
        error: 'Verified payment amount or currency does not match the course fee.',
      });
    }

    return res.status(200).json({
      verified: true,
      reference: tx.reference ?? reference,
      amountKobo: tx.amount,
      channel: tx.channel ?? 'paystack',
      paidAt: tx.paid_at ?? new Date().toISOString(),
    });
  } catch {
    return res.status(502).json({
      verified: false,
      error: 'Could not reach Paystack to verify payment.',
    });
  }
}
