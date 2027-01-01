import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { ApplicationFile, Opportunity } from '../../types';
import { opportunitiesService } from '../../services/opportunitiesService';
import { applicationsService } from '../../services/applicationsService';
import { validateEmail, validateRequired } from '../../lib/validation';
import { PageHeader } from '../../components/PageHeader';
import { FileUpload } from '../../components/FileUpload';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSelectClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

export const ApplicationNewPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [opportunityId, setOpportunityId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [summary, setSummary] = useState('');
  const [channel, setChannel] = useState('Email submission');
  const [file, setFile] = useState<ApplicationFile | null>(null);
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void opportunitiesService.list().then((list) => {
      setOpportunities(list.filter((o) => o.state !== 'archived'));
      if (list[0]) setOpportunityId(list[0].id);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      opportunityId: validateRequired(opportunityId, 'Opportunity'),
      name: validateRequired(name, 'Applicant name'),
      email: validateEmail(email),
      summary: validateRequired(summary, 'Application summary'),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const opp = opportunities.find((o) => o.id === opportunityId);
    if (!opp) return;

    setSubmitting(true);
    try {
      const created = await applicationsService.create({
        type: opp.type,
        opportunityId: opp.id,
        opportunityTitle: opp.title,
        applicant: { name: name.trim(), email: email.trim(), phone: phone.trim() },
        answers: {
          'Submission Channel': channel,
          'Summary / Cover Note': summary.trim(),
        },
        files: file ? [file] : [],
        status: 'New',
        decision: 'Pending',
        source: 'admin',
      });
      showToast(`Application ${created.id} logged as Added by admin.`);
      navigate(`/applications/${created.id}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save application.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        backLink={
          <Link
            to="/applications"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#667085] hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to applications</span>
          </Link>
        }
        title="Add Application"
        description="Log an application received by email, post, or in person. It will be marked as Added by admin."
      />

      <form
        onSubmit={handleSubmit}
        className="max-w-[760px] rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-5"
        noValidate
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Opportunity"
            htmlFor="new-app-opp"
            error={errors.opportunityId}
            required
          >
            <select
              id="new-app-opp"
              value={opportunityId}
              onChange={(e) => setOpportunityId(e.target.value)}
              className={adminSelectClass}
            >
              {opportunities.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title} ({o.type})
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Submission Channel" htmlFor="new-app-channel">
            <select
              id="new-app-channel"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className={adminSelectClass}
            >
              <option value="Email submission">Email submission</option>
              <option value="Hardcopy / Post">Hardcopy / Post</option>
              <option value="Partner referral">Partner referral</option>
              <option value="In-person drop-off">In-person drop-off</option>
            </select>
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Applicant Full Name" htmlFor="new-app-name" error={errors.name} required>
            <input
              id="new-app-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Amina Bello"
              className={adminInputClass}
            />
          </FormField>

          <FormField label="Email Address" htmlFor="new-app-email" error={errors.email} required>
            <input
              id="new-app-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="applicant@example.com"
              className={adminInputClass}
            />
          </FormField>
        </div>

        <FormField label="Phone Number" htmlFor="new-app-phone">
          <input
            id="new-app-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            className={adminInputClass}
          />
        </FormField>

        <FormField
          label="Summary / Application Notes"
          htmlFor="new-app-summary"
          error={errors.summary}
          required
        >
          <textarea
            id="new-app-summary"
            rows={4}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Key qualifications, proposal summary, or notes accompanying this submission…"
            className={adminTextareaClass}
          />
        </FormField>

        <FileUpload
          label="Supporting Document (CV / Proposal)"
          mode="document"
          valueUrl={file?.url}
          valueName={file?.name}
          valueSize={file?.size}
          onSelect={(f, url) =>
            setFile({ name: f.name, size: f.size, type: f.type, url })
          }
          onClear={() => setFile(null)}
        />

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#eaecf0]">
          <Link to="/applications" className={adminSecondaryBtnClass}>
            Cancel
          </Link>
          <button type="submit" disabled={submitting} className={adminPrimaryBtnClass}>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{submitting ? 'Saving…' : 'Save application'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
