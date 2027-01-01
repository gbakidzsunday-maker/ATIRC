import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Globe, Plus, Save, Trash2 } from 'lucide-react';
import { AdminCourse, AdminUser, CourseLevel, CourseType, PublishState } from '../../types';
import { coursesService } from '../../services/coursesService';
import { can } from '../../lib/permissions';
import { formatNaira } from '../../lib/dates';
import { validatePrice, validateRequired, validateTitle } from '../../lib/validation';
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

interface CourseFormPageProps {
  user: AdminUser;
}

export const CourseFormPage: React.FC<CourseFormPageProps> = ({ user }) => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const canPublish = can(user.role, 'courses:publish');

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Software Development');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('8 Weeks');
  const [level, setLevel] = useState<CourseLevel>('Beginner');
  const [type, setType] = useState<CourseType>('Hybrid');
  const [price, setPrice] = useState('0');
  const [originalPrice, setOriginalPrice] = useState('');
  const [instructor, setInstructor] = useState('');
  const [cohortStart, setCohortStart] = useState('');
  const [highlights, setHighlights] = useState<string[]>(['']);
  const [syllabus, setSyllabus] = useState<string[]>(['']);
  const [image, setImage] = useState<string | undefined>(undefined);
  const [imageAlt, setImageAlt] = useState('');
  const [popular, setPopular] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [state, setState] = useState<PublishState>('draft');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    void coursesService.get(id).then((c) => {
      if (c) {
        setTitle(c.title);
        setCategory(c.category);
        setDescription(c.description);
        setDuration(c.duration);
        setLevel(c.level);
        setType(c.type);
        setPrice(String(c.price));
        setOriginalPrice(c.originalPrice ? String(c.originalPrice) : '');
        setInstructor(c.instructor);
        setCohortStart(c.cohortStart);
        setHighlights(c.highlights.length ? c.highlights : ['']);
        setSyllabus(c.syllabus.length ? c.syllabus : ['']);
        setImage(c.image);
        setImageAlt(c.imageAlt ?? '');
        setPopular(c.popular);
        setFeatured(c.featured);
        setState(c.state);
      }
      setLoading(false);
    });
  }, [id]);

  const handleSave = async (targetState: PublishState) => {
    const nextErrors = {
      title: validateTitle(title),
      category: validateRequired(category, 'Category'),
      instructor: validateRequired(instructor, 'Instructor'),
      price: validatePrice(price),
      imageAlt: image && !imageAlt.trim() ? 'Image alt text is required.' : null,
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSaving(true);
    const payload: Omit<AdminCourse, 'id' | 'updatedAt'> = {
      title: title.trim(),
      category: category.trim(),
      description: description.trim(),
      duration: duration.trim(),
      level,
      type,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      instructor: instructor.trim(),
      cohortStart,
      highlights: highlights.map((h) => h.trim()).filter(Boolean),
      syllabus: syllabus.map((s) => s.trim()).filter(Boolean),
      image,
      imageAlt: imageAlt.trim() || undefined,
      popular,
      featured,
      state: targetState,
    };

    try {
      if (isEditing && id) {
        await coursesService.update(id, payload);
      } else {
        await coursesService.create(payload);
      }
      showToast(targetState === 'published' ? 'Course published.' : 'Course draft saved.');
      navigate('/courses');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save course.', 'error');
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
            to="/courses"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#667085] hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to courses</span>
          </Link>
        }
        title={isEditing ? 'Edit Course' : 'New Course'}
        description="Configure course curriculum, instructor, Naira pricing, and cohort schedule."
        action={
          <div className="flex items-center gap-2">
            <StatusBadge status={state} />
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className={adminSecondaryBtnClass}
            >
              {showPreview ? 'Hide preview' : 'Preview'}
            </button>
          </div>
        }
      />

      <div className={`grid grid-cols-1 gap-6 ${showPreview ? 'xl:grid-cols-2' : ''}`}>
        <div className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Course Title" htmlFor="crs-title" error={errors.title} required>
              <input
                id="crs-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Applied Data Science"
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Category" htmlFor="crs-category" error={errors.category} required>
              <input
                id="crs-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Cyber Security"
                className={adminInputClass}
              />
            </FormField>
          </div>

          <FormField label="Description" htmlFor="crs-desc">
            <textarea
              id="crs-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Overview of what learners will build and achieve…"
              className={adminTextareaClass}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Duration" htmlFor="crs-duration">
              <input
                id="crs-duration"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="8 Weeks"
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Level" htmlFor="crs-level">
              <select
                id="crs-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as CourseLevel)}
                className={adminSelectClass}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advance">Advance</option>
                <option value="Expert">Expert</option>
              </select>
            </FormField>
            <FormField label="Delivery Type" htmlFor="crs-type">
              <select
                id="crs-type"
                value={type}
                onChange={(e) => setType(e.target.value as CourseType)}
                className={adminSelectClass}
              >
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
                <option value="Onsite">Onsite</option>
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Price (NGN)"
              htmlFor="crs-price"
              error={errors.price}
              help="Enter 0 for free courses."
            >
              <input
                id="crs-price"
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Original Price (NGN)" htmlFor="crs-orig-price" help="Optional strikethrough price.">
              <input
                id="crs-orig-price"
                type="number"
                min={0}
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Instructor" htmlFor="crs-instructor" error={errors.instructor} required>
              <input
                id="crs-instructor"
                type="text"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
                placeholder="e.g. Dr. Kemi Adeyemi"
                className={adminInputClass}
              />
            </FormField>
            <FormField label="Cohort Start Date" htmlFor="crs-cohort">
              <input
                id="crs-cohort"
                type="date"
                value={cohortStart}
                onChange={(e) => setCohortStart(e.target.value)}
                className={adminInputClass}
              />
            </FormField>
          </div>

          {/* Highlights */}
          <div className="space-y-2">
            <span className="block font-sans text-[13.5px] font-medium text-[#344054]">
              Highlights
            </span>
            {highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={h}
                  onChange={(e) => {
                    const copy = [...highlights];
                    copy[i] = e.target.value;
                    setHighlights(copy);
                  }}
                  placeholder={`Highlight ${i + 1}`}
                  className={adminInputClass}
                />
                {highlights.length > 1 && (
                  <button
                    type="button"
                    aria-label="Remove highlight"
                    onClick={() => setHighlights(highlights.filter((_, idx) => idx !== i))}
                    className="p-2 text-[#667085] hover:text-[#b42318] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => setHighlights([...highlights, ''])}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#cf1c25] hover:underline cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add highlight</span>
            </button>
          </div>

          {/* Syllabus */}
          <div className="space-y-2">
            <span className="block font-sans text-[13.5px] font-medium text-[#344054]">
              Syllabus Modules
            </span>
            {syllabus.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={s}
                  onChange={(e) => {
                    const copy = [...syllabus];
                    copy[i] = e.target.value;
                    setSyllabus(copy);
                  }}
                  placeholder={`Module ${i + 1}`}
                  className={adminInputClass}
                />
                {syllabus.length > 1 && (
                  <button
                    type="button"
                    aria-label="Remove module"
                    onClick={() => setSyllabus(syllabus.filter((_, idx) => idx !== i))}
                    className="p-2 text-[#667085] hover:text-[#b42318] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => setSyllabus([...syllabus, ''])}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#cf1c25] hover:underline cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add module</span>
            </button>
          </div>

          <FileUpload
            label="Course Thumbnail"
            mode="image"
            valueUrl={image}
            valueName={image ? 'Course image' : undefined}
            onSelect={(_f, url) => setImage(url)}
            onClear={() => {
              setImage(undefined);
              setImageAlt('');
            }}
          />

          {image && (
            <FormField label="Image Alt Text" htmlFor="crs-alt" error={errors.imageAlt} required>
              <input
                id="crs-alt"
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe the course cover image…"
                className={adminInputClass}
              />
            </FormField>
          )}

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#344054] cursor-pointer">
              <input
                type="checkbox"
                checked={popular}
                onChange={(e) => setPopular(e.target.checked)}
                className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
              />
              <span>Mark as Popular</span>
            </label>
            <label className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#344054] cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
              />
              <span>Featured on Learning hero</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-[#eaecf0]">
            <Link to="/courses" className={adminSecondaryBtnClass}>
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
            {canPublish && (
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('published')}
                className={adminPrimaryBtnClass}
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{saving ? 'Saving…' : 'Publish'}</span>
              </button>
            )}
          </div>
        </div>

        {showPreview && (
          <div className="xl:sticky xl:top-24 h-fit">
            <PreviewPanel title="Course Card Preview">
              <div className="rounded-[12px] border border-[#eaecf0] overflow-hidden bg-white max-w-[360px] mx-auto">
                {image ? (
                  <img src={image} alt={imageAlt || title} className="h-44 w-full object-cover" />
                ) : (
                  <div className="h-44 bg-[#f2f4f7] flex items-center justify-center text-[13px] text-[#667085]">
                    Thumbnail preview
                  </div>
                )}
                <div className="p-4 space-y-2">
                  <span className="inline-block rounded-md bg-[#fee9ea] px-2 py-0.5 text-[11px] font-semibold text-[#cf1c25]">
                    {category}
                  </span>
                  <h3 className="font-sans font-semibold text-[16px] text-[#101828]">
                    {title || 'Untitled Course'}
                  </h3>
                  <p className="text-[13px] text-[#667085] line-clamp-2">
                    {description || 'Course summary appears here.'}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-[#eaecf0] text-[13px]">
                    <span className="text-[#667085]">{duration} · {level}</span>
                    <span className="font-bold text-[#15803d]">{formatNaira(Number(price) || 0)}</span>
                  </div>
                </div>
              </div>
            </PreviewPanel>
          </div>
        )}
      </div>
    </div>
  );
};
