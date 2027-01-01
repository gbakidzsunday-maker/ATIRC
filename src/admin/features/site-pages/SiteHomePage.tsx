import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { SiteHomeContent } from '../../types';
import { sitePagesService } from '../../services/sitePagesService';
import { makeId } from '../../services/storage';
import { PageHeader } from '../../components/PageHeader';
import { ErrorState, SkeletonRows } from '../../components/States';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

export const SiteHomePage: React.FC = () => {
  const { showToast } = useToast();
  const [data, setData] = useState<SiteHomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await sitePagesService.getHome());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load home settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      const { updatedAt: _u, ...rest } = data;
      setData(await sitePagesService.saveHome(rest));
      showToast('Site & home content saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Save failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <SkeletonRows rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Home & Contact"
        description="Manage the website announcement bar, testimonials, FAQs, contact details, and social media links."
        action={
          <button type="button" disabled={saving} onClick={handleSave} className={adminPrimaryBtnClass}>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? 'Saving…' : 'Save changes'}</span>
          </button>
        }
      />

      {/* Announcement bar */}
      <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-sans text-[16px] font-semibold text-[#101828]">Announcement Bar</h2>
          <label className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#344054] cursor-pointer">
            <input
              type="checkbox"
              checked={data.announcementEnabled}
              onChange={(e) => setData({ ...data, announcementEnabled: e.target.checked })}
              className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
            />
            <span>Visible on site</span>
          </label>
        </div>
        <FormField label="Banner Message" htmlFor="sh-ann-text">
          <input
            id="sh-ann-text"
            type="text"
            value={data.announcementText}
            onChange={(e) => setData({ ...data, announcementText: e.target.value })}
            className={adminInputClass}
          />
        </FormField>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Button Label" htmlFor="sh-ann-btn">
            <input
              id="sh-ann-btn"
              type="text"
              value={data.announcementLinkText}
              onChange={(e) => setData({ ...data, announcementLinkText: e.target.value })}
              className={adminInputClass}
            />
          </FormField>
          <FormField label="Button URL" htmlFor="sh-ann-url">
            <input
              id="sh-ann-url"
              type="text"
              value={data.announcementLinkUrl}
              onChange={(e) => setData({ ...data, announcementLinkUrl: e.target.value })}
              className={adminInputClass}
            />
          </FormField>
        </div>
      </section>

      {/* Testimonials */}
      <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-[16px] font-semibold text-[#101828]">Testimonials</h2>
          <button
            type="button"
            onClick={() =>
              setData({
                ...data,
                testimonials: [
                  ...data.testimonials,
                  { id: makeId('test'), name: '', role: '', quote: '', published: true },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#cf1c25] hover:underline cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add testimonial</span>
          </button>
        </div>
        {data.testimonials.map((item) => (
          <div
            key={item.id}
            className="rounded-[10px] border border-[#eaecf0] bg-[#fcfcfd] p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#344054] cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.published}
                  onChange={(e) =>
                    setData({
                      ...data,
                      testimonials: data.testimonials.map((t) =>
                        t.id === item.id ? { ...t, published: e.target.checked } : t
                      ),
                    })
                  }
                  className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
                />
                <span>Published</span>
              </label>
              <button
                type="button"
                aria-label="Remove testimonial"
                onClick={() =>
                  setData({
                    ...data,
                    testimonials: data.testimonials.filter((t) => t.id !== item.id),
                  })
                }
                className="p-1 text-[#b42318] hover:bg-[#fef3f2] rounded cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Person name"
                value={item.name}
                onChange={(e) =>
                  setData({
                    ...data,
                    testimonials: data.testimonials.map((t) =>
                      t.id === item.id ? { ...t, name: e.target.value } : t
                    ),
                  })
                }
                className={adminInputClass}
              />
              <input
                type="text"
                placeholder="Role / Cohort"
                value={item.role}
                onChange={(e) =>
                  setData({
                    ...data,
                    testimonials: data.testimonials.map((t) =>
                      t.id === item.id ? { ...t, role: e.target.value } : t
                    ),
                  })
                }
                className={adminInputClass}
              />
            </div>
            <textarea
              rows={2}
              placeholder="Quote…"
              value={item.quote}
              onChange={(e) =>
                setData({
                  ...data,
                  testimonials: data.testimonials.map((t) =>
                    t.id === item.id ? { ...t, quote: e.target.value } : t
                  ),
                })
              }
              className={adminTextareaClass}
            />
          </div>
        ))}
      </section>

      {/* FAQs */}
      <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-[16px] font-semibold text-[#101828]">FAQs</h2>
          <button
            type="button"
            onClick={() =>
              setData({
                ...data,
                faqs: [...data.faqs, { id: makeId('faq'), question: '', answer: '', published: true }],
              })
            }
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#cf1c25] hover:underline cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add FAQ</span>
          </button>
        </div>
        {data.faqs.map((faq) => (
          <div
            key={faq.id}
            className="rounded-[10px] border border-[#eaecf0] bg-[#fcfcfd] p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#344054] cursor-pointer">
                <input
                  type="checkbox"
                  checked={faq.published}
                  onChange={(e) =>
                    setData({
                      ...data,
                      faqs: data.faqs.map((f) =>
                        f.id === faq.id ? { ...f, published: e.target.checked } : f
                      ),
                    })
                  }
                  className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
                />
                <span>Published</span>
              </label>
              <button
                type="button"
                aria-label="Remove FAQ"
                onClick={() =>
                  setData({ ...data, faqs: data.faqs.filter((f) => f.id !== faq.id) })
                }
                className="p-1 text-[#b42318] hover:bg-[#fef3f2] rounded cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Question"
              value={faq.question}
              onChange={(e) =>
                setData({
                  ...data,
                  faqs: data.faqs.map((f) =>
                    f.id === faq.id ? { ...f, question: e.target.value } : f
                  ),
                })
              }
              className={adminInputClass}
            />
            <textarea
              rows={2}
              placeholder="Answer…"
              value={faq.answer}
              onChange={(e) =>
                setData({
                  ...data,
                  faqs: data.faqs.map((f) =>
                    f.id === faq.id ? { ...f, answer: e.target.value } : f
                  ),
                })
              }
              className={adminTextareaClass}
            />
          </div>
        ))}
      </section>

      {/* Contact & Social */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
          <h2 className="font-sans text-[16px] font-semibold text-[#101828]">Contact Details</h2>
          <FormField label="Public Email" htmlFor="ct-email">
            <input
              id="ct-email"
              type="email"
              value={data.contact.email}
              onChange={(e) =>
                setData({ ...data, contact: { ...data.contact, email: e.target.value } })
              }
              className={adminInputClass}
            />
          </FormField>
          <FormField label="Phone" htmlFor="ct-phone">
            <input
              id="ct-phone"
              type="text"
              value={data.contact.phone}
              onChange={(e) =>
                setData({ ...data, contact: { ...data.contact, phone: e.target.value } })
              }
              className={adminInputClass}
            />
          </FormField>
          <FormField label="Address" htmlFor="ct-addr">
            <textarea
              id="ct-addr"
              rows={2}
              value={data.contact.address}
              onChange={(e) =>
                setData({ ...data, contact: { ...data.contact, address: e.target.value } })
              }
              className={adminTextareaClass}
            />
          </FormField>
          <FormField label="Office Hours" htmlFor="ct-hours">
            <input
              id="ct-hours"
              type="text"
              value={data.contact.hours}
              onChange={(e) =>
                setData({ ...data, contact: { ...data.contact, hours: e.target.value } })
              }
              className={adminInputClass}
            />
          </FormField>
        </section>

        <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
          <h2 className="font-sans text-[16px] font-semibold text-[#101828]">Social Links</h2>
          {(['linkedin', 'twitter', 'facebook', 'instagram', 'youtube'] as const).map((key) => (
            <FormField
              key={key}
              label={key.charAt(0).toUpperCase() + key.slice(1)}
              htmlFor={`soc-${key}`}
            >
              <input
                id={`soc-${key}`}
                type="url"
                value={data.social[key]}
                onChange={(e) =>
                  setData({ ...data, social: { ...data.social, [key]: e.target.value } })
                }
                placeholder={`https://${key}.com/…`}
                className={adminInputClass}
              />
            </FormField>
          ))}
        </section>
      </div>
    </div>
  );
};
