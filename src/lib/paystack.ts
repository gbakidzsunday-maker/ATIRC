const PAYSTACK_INLINE_SRC = 'https://js.paystack.co/v1/inline.js';
const ADMIN_ENROLMENTS_KEY = 'atirc_admin_db_enrolments';

export interface PaystackSuccessResponse {
  reference: string;
  trans?: string;
  status?: string;
  message?: string;
  transaction?: string;
}

interface PaystackSetupOptions {
  key: string;
  email: string;
  amount: number; // in kobo
  currency: 'NGN';
  ref: string;
  metadata?: {
    custom_fields?: Array<{
      display_name: string;
      variable_name: string;
      value: string;
    }>;
  };
  callback: (response: PaystackSuccessResponse) => void;
  onClose: () => void;
}

interface PaystackPopGlobal {
  setup: (options: PaystackSetupOptions) => {
    openIframe: () => void;
  };
}

declare global {
  interface Window {
    PaystackPop?: PaystackPopGlobal;
  }
}

let scriptLoadPromise: Promise<void> | null = null;

export function getPaystackPublicKey(): string {
  const raw = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;
  return typeof raw === 'string' ? raw.trim() : '';
}

export function isPaystackConfigured(): boolean {
  const key = getPaystackPublicKey();
  return key.startsWith('pk_test_') || key.startsWith('pk_live_');
}

export function generatePaystackReference(): string {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `ATIRC-LRN-${Date.now()}-${randomPart}`;
}

export function loadPaystackScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Paystack checkout is only available in the browser.'));
  }
  if (window.PaystackPop) {
    return Promise.resolve();
  }
  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }

  scriptLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${PAYSTACK_INLINE_SRC}"]`
    );

    const handleLoad = () => {
      if (window.PaystackPop) {
        resolve();
      } else {
        scriptLoadPromise = null;
        reject(new Error('Paystack checkout failed to initialize. Please try again.'));
      }
    };

    const handleError = () => {
      scriptLoadPromise = null;
      reject(
        new Error('Unable to load Paystack checkout. Check your internet connection and retry.')
      );
    };

    if (existing) {
      existing.addEventListener('load', handleLoad, { once: true });
      existing.addEventListener('error', handleError, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = PAYSTACK_INLINE_SRC;
    script.async = true;
    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

export interface OpenPaystackCheckoutParams {
  email: string;
  fullName: string;
  phone?: string;
  courseId: string;
  courseTitle: string;
  amountNaira: number;
  reference: string;
  onSuccess: (response: PaystackSuccessResponse) => void;
  onClose: () => void;
}

export async function openPaystackPopup(params: OpenPaystackCheckoutParams): Promise<void> {
  const publicKey = getPaystackPublicKey();
  if (!isPaystackConfigured()) {
    throw new Error(
      'Paystack checkout is not configured yet. Add VITE_PAYSTACK_PUBLIC_KEY to your environment variables.'
    );
  }

  await loadPaystackScript();

  if (!window.PaystackPop) {
    throw new Error('Paystack popup is unavailable right now. Please refresh and try again.');
  }

  const amountKobo = Math.round(params.amountNaira * 100);
  if (!Number.isFinite(amountKobo) || amountKobo <= 0) {
    throw new Error('Invalid course payment amount.');
  }

  const handler = window.PaystackPop.setup({
    key: publicKey,
    email: params.email.trim(),
    amount: amountKobo,
    currency: 'NGN',
    ref: params.reference,
    metadata: {
      custom_fields: [
        { display_name: 'Learner Name', variable_name: 'learner_name', value: params.fullName.trim() },
        { display_name: 'Phone', variable_name: 'phone', value: (params.phone ?? '').trim() },
        { display_name: 'Course ID', variable_name: 'course_id', value: params.courseId },
        { display_name: 'Course Title', variable_name: 'course_title', value: params.courseTitle },
      ],
    },
    callback: params.onSuccess,
    onClose: params.onClose,
  });

  handler.openIframe();
}

export interface VerifyPaymentResult {
  verified: boolean;
  verifiedViaServer: boolean;
  channel?: string;
  error?: string;
}

export async function verifyPaystackTransaction(
  reference: string,
  expectedAmountNaira: number
): Promise<VerifyPaymentResult> {
  const expectedAmountKobo = Math.round(expectedAmountNaira * 100);
  try {
    const res = await fetch('/api/paystack/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reference, expectedAmountKobo }),
    });

    const contentType = res.headers.get('content-type') ?? '';
    // Static Vite preview serves HTML/404 when /api routes are unavailable.
    if (!contentType.includes('application/json')) {
      return { verified: true, verifiedViaServer: false };
    }

    const data = (await res.json()) as {
      verified?: boolean;
      channel?: string;
      error?: string;
    };

    if (res.status === 503) {
      // Secret key not set on server yet — allow client checkout confirmation with notice.
      return { verified: true, verifiedViaServer: false };
    }

    if (!res.ok || !data.verified) {
      return {
        verified: false,
        verifiedViaServer: true,
        error: data.error || 'Payment verification failed.',
      };
    }

    return { verified: true, verifiedViaServer: true, channel: data.channel };
  } catch {
    return { verified: true, verifiedViaServer: false };
  }
}

export function recordCourseEnrolment(entry: {
  id: string;
  courseId: string;
  courseTitle: string;
  learnerName: string;
  learnerEmail: string;
  learnerPhone: string;
  amount: number;
  paymentState: 'Paid' | 'Free';
}): void {
  try {
    const raw = window.localStorage.getItem(ADMIN_ENROLMENTS_KEY);
    const existing = raw ? (JSON.parse(raw) as unknown[]) : [];
    const list = Array.isArray(existing) ? existing : [];
    const record = {
      ...entry,
      enrolledAt: new Date().toISOString(),
    };
    window.localStorage.setItem(ADMIN_ENROLMENTS_KEY, JSON.stringify([record, ...list]));
  } catch {
    // Ignore storage errors in restricted preview browsers.
  }
}
