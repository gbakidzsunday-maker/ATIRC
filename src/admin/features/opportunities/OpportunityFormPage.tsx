import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Globe, Plus, Save, Trash2 } from 'lucide-react';
import { AdminUser, ApplicationType, EmploymentType, Opportunity, PublishState } from '../../types';
import { opportunitiesService } from '../../services/opportunitiesService';
import { can } from '../../lib/permissions';
import { validateFutureDeadline, validateRequired, validateTitle } from '../../lib/validation';
import { PageHeader } from '../../components/PageHeader';
import { FileUpload } from '../../components/FileUpload';
import { PreviewPanel } from '../../components/PreviewPanel';
import { StatusBadge } from '../../components/StatusBadge';
import { SkeletonRows } from '../../components/States';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSelectClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

interface OpportunityFormPageProps {
  user: AdminUser;
}

const OPP_TYPES: ApplicationType[] = [
  'Job Application',
  'Internship',
  'Incubation',
  'Research',
  'Consultancy',
];

const EMP_TYPES: EmploymentType[] = [
  'Full-Time',
  'Part-Time',
  'Hybrid',
  'Internship',
  'Contract',
];

export const OpportunityFormPage: React.FC<OpportunityFormPageProps> = ({ user }) => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const canPublish = can(user.role, 'opportunities:publish');

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const [title, setTitle] = useState('');
  const [type, setType] = useState<ApplicationType>('Job Application');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState<string[]>(['']);
  const [location, setLocation] = useState('Abuja (Hybrid)');
  const [deadline, setDeadline] = useState('');
  const [slots, setSlots] = useState('');
  const [department, setDepartment] = useState('');
  const [employmentType, setEmploymentType] = useState<EmploymentType>('Full-Time');
  const [image, setImage] = useState<string | undefined>(undefined);
  const [imageAlt, setImageAlt] = useState('');
  const [state, setState] = useState<PublishState>('draft');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    void opportunitiesService.get(id).then((opp) => {
      if (opp) {
        setTitle(opp.title);
        setType(opp.type);
        setSummary(opp.summary);
        setDescription(opp.description);
        setRequirements(opp.requirements.length ? opp.requirements : ['']);
        setLocation(opp.location);
        setDeadline(opp.deadline);
        setSlots(opp.slots ? String(opp.slots) : '');
        setDepartment(opp.department ?? '');
        setEmploymentType(opp.employmentType ?? 'Full-Time');
        setImage(opp.image);
        setImageAlt(opp.imageAlt ?? '');
        setState(opp.state);
      }
      setLoading(false);
    });
  }, [id]);

  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  const markDirty = () => {
    if (!dirty) setDirty(true);
  };

  const handleSave = async (targetState: PublishState) => {
    const nextErrors: Record<string, string | null> = {
      title: validateTitle(title),
      summary: validateRequired(summary, 'Summary'),
      location: validateRequired(location, 'Location'),
      deadline:
        targetState === 'published'
          ? validateFutureDeadline(deadline)
          : validateRequired(deadline, 'Deadline'),
      imageAlt: image && !imageAlt.trim() ? 'Alt text is required when an image is added.' : null,
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      showToast('Please fix the highlighted fields before saving.', 'error');
      return;
    }

    setSaving(true);
    const payload: Omit<Opportunity, 'id' | 'updatedAt'> = {
      title: title.trim(),
      type,
      summary: summary.trim(),
      description: description.trim(),
      requirements: requirements.map((r) => r.trim()).filter(Boolean),
      location: location.trim(),
      deadline,
      slots: slots ? Number(slots) : undefined,
      department: type === 'Job Application' || type === 'Internship' ? department.trim() : undefined,
      employmentType:
        type === 'Job Application' || type === 'Internship' ? employmentType : undefined,
      image,
      imageAlt: imageAlt.trim() || undefined,
      state: targetState,
    };

    try {
      if (isEditing && id) {
        await opportunitiesService.update(id, payload);
        showToast(targetState === 'published' ? 'Opportunity published.' : 'Changes saved.');
      } else {
        await opportunitiesService.create(payload);
        showToast(targetState === 'published' ? 'Opportunity published.' : 'Draft saved.');
      }
      setDirty(false);
      navigate('/opportunities');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save opportunity.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <SkeletonRows rows={6} />;

  return (
    <div>
      <PageHeader
        backLink={
          <Link
            to="/opportunities"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#667085] hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to opportunities</span>
          </Link>
        }
        title={isEditing ? 'Edit Opportunity' : 'New Opportunity'}
        description="Configure opening details, requirements, cover media, and publication deadline."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={state} />
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className={adminSecondaryBtnClass}
            >
              {showPreview ? 'Hide preview' : 'Preview'}
            </button>
          </div>
        }
      />

      <div className={`grid grid-cols-1 gap-6 ${showPreview ? 'xl:grid-cols-2' : ''}`}>
        <div className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-5">
          <FormField label="Title" htmlFor="opp-title" error={errors.title} required help="Maximum 120 characters.">
            <input
              id="opp-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                markDirty();
              }}
              placeholder="e.g. Research Associate — Clean Energy"
              className={adminInputClass}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Opportunity Type" htmlFor="opp-type" required>
              <select
                id="opp-type"
                value={type}
                onChange={(e) => {
                  setType(e.target.value as ApplicationType);
                  markDirty();
                }}
                className={adminSelectClass}
              >
                {OPP_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Location" htmlFor="opp-location" error={errors.location} required>
              <input
                id="opp-location"
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  markDirty();
                }}
                placeholder="Abuja / Remote / Hybrid"
                className={adminInputClass}
              />
            </FormField>
          </div>

          {(type === 'Job Application' || type === 'Internship') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[8px] border border-[#eaecf0] bg-[#f9fafb] p-4">
              <FormField label="Department" htmlFor="opp-dept">
                <input
                  id="opp-dept"
                  type="text"
                  value={department}
                  onChange={(e) => {
                    setDepartment(e.target.value);
                    markDirty();
                  }}
                  placeholder="e.g. Energy & Systems Lab"
                  className={adminInputClass}
                />
              </FormField>
              <FormField label="Employment Type" htmlFor="opp-emp-type">
                <select
                  id="opp-emp-type"
                  value={employmentType}
                  onChange={(e) => {
                    setEmploymentType(e.target.value as EmploymentType);
                    markDirty();
                  }}
                  className={adminSelectClass}
                >
                  {EMP_TYPES.map((et) => (
                    <option key={et} value={et}>
                      {et}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Application Deadline"
              htmlFor="opp-deadline"
              error={errors.deadline}
              required
              help="Must be in the future to publish."
            >
              <input
                id="opp-deadline"
                type="date"
                value={deadline}
                onChange={(e) => {
                  setDeadline(e.target.value);
                  markDirty();
                }}
                className={adminInputClass}
              />
            </FormField>

            <FormField label="Available Slots" htmlFor="opp-slots" help="Optional.">
              <input
                id="opp-slots"
                type="number"
                min={1}
                value={slots}
                onChange={(e) => {
                  setSlots(e.target.value);
                  markDirty();
                }}
                placeholder="e.g. 5"
                className={adminInputClass}
              />
            </FormField>
          </div>

          <FormField label="Short Summary" htmlFor="opp-summary" error={errors.summary} required>
            <textarea
              id="opp-summary"
              rows={2}
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                markDirty();
              }}
              placeholder="One- or two-sentence overview shown on cards…"
              className={adminTextareaClass}
            />
          </FormField>

          <FormField label="Full Description" htmlFor="opp-desc">
            <textarea
              id="opp-desc"
              rows={5}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                markDirty();
              }}
              placeholder="Detailed scope, responsibilities, and expected outcomes…"
              className={adminTextareaClass}
            />
          </FormField>

          <div className="space-y-2">
            <span className="block font-sans text-[13.5px] font-medium text-[#344054]">
              Requirements
            </span>
            {requirements.map((req, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={req}
                  onChange={(e) => {
                    const copy = [...requirements];
                    copy[idx] = e.target.value;
                    setRequirements(copy);
                    markDirty();
                  }}
                  placeholder={`Requirement ${idx + 1}`}
                  className={adminInputClass}
                />
                {requirements.length > 1 && (
                  <button
                    type="button"
                    aria-label="Remove requirement"
                    onClick={() => {
                      setRequirements(requirements.filter((_, i) => i !== idx));
                      markDirty();
                    }}
                    className="rounded-[8px] p-2.5 text-[#667085] hover:bg-[#fef3f2] hover:text-[#b42318] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => setRequirements([...requirements, ''])}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#cf1c25] hover:underline cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add requirement</span>
            </button>
          </div>

          <FileUpload
            label="Cover Image"
            mode="image"
            valueUrl={image}
            valueName={image ? 'Opportunity cover image' : undefined}
            onSelect={(_f, url) => {
              setImage(url);
              markDirty();
            }}
            onClear={() => {
              setImage(undefined);
              setImageAlt('');
              markDirty();
            }}
          />

          {image && (
            <FormField
              label="Image Alt Text"
              htmlFor="opp-img-alt"
              error={errors.imageAlt}
              required
              help="Describes the image for screen readers and accessibility."
            >
              <input
                id="opp-img-alt"
                type="text"
                value={imageAlt}
                onChange={(e) => {
                  setImageAlt(e.target.value);
                  markDirty();
                }}
                placeholder="Describe what appears in the image…"
                className={adminInputClass}
              />
            </FormField>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-[#eaecf0]">
            <Link to="/opportunities" className={adminSecondaryBtnClass}>
              Cancel
            </Link>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('draft')}
              className={adminSecondaryBtnClass}
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save draft</span>
            </button>
            {canPublish ? (
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('published')}
                className={adminPrimaryBtnClass}
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{saving ? 'Saving…' : 'Publish'}</span>
              </button>
            ) : (
              <span className="text-[12.5px] text-[#667085]">
                Super Admin approval required to publish.
              </span>
            )}
          </div>
        </div>

        {showPreview && (
          <div className="xl:sticky xl:top-24 h-fit">
            <PreviewPanel title="Live Opportunity Preview">
              <div className="space-y-4">
                {image && (
                  <img
                    src={image}
                    alt={imageAlt || title}
                    className="w-full h-44 object-cover rounded-[8px]"
                  />
                )}
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium">
                  <span className="rounded-full bg-[#fee9ea] px-2.5 py-0.5 text-[#cf1c25]">
                    {type}
                  </span>
                  <span className="text-[#667085]">{location || 'Location TBD'}</span>
                  {deadline && <span className="text-[#667085]">· Due {deadline}</span>}
                </div>
                <h2 className="font-display font-bold text-[22px] text-[#101828]">
                  {title || 'Untitled Opportunity'}
                </h2>
                <p className="text-[14px] text-[#344054]">
                  {summary || 'Summary text will appear here.'}
                </p>
                {description && (
                  <p className="text-[13.5px] leading-[21px] text-[#475467] whitespace-pre-line">
                    {description}
                  </p>
                )}
                {requirements.some((r) => r.trim()) && (
                  <ul className="list-disc pl-5 space-y-1 text-[13.5px] text-[#344054]">
                    {requirements
                      .filter((r) => r.trim())
                      .map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                  </ul>
                )}
              </div>
            </PreviewPanel>
          </div>
        )}
      </div>
    </div>
  );
};
