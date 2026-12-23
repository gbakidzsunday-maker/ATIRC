import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, UploadCloud, User, X } from 'lucide-react';
import { AuthenticatedUser } from './AuthModal';

interface ProfileModalProps {
  isOpen: boolean;
  user: AuthenticatedUser;
  onClose: () => void;
  onSaveProfile: (updated: AuthenticatedUser) => void;
  onDeleteAccount: () => void;
}

const NigeriaFlag: React.FC = () => (
  <svg
    viewBox="0 0 24 16"
    className="w-[22px] h-[15px] rounded-[2px] shrink-0"
    aria-hidden="true"
  >
    <rect width="8" height="16" x="0" y="0" fill="#008751" />
    <rect width="8" height="16" x="8" y="0" fill="#FFFFFF" />
    <rect width="8" height="16" x="16" y="0" fill="#008751" />
  </svg>
);

const splitName = (fullName: string): { firstName: string; lastName: string } => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: '', lastName: '' };
  if (parts.length === 1) return { firstName: parts[0], lastName: '' };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
};

const ACCEPTED_IMAGE_TYPES = ['image/svg+xml', 'image/png', 'image/jpeg', 'image/gif'];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  user,
  onClose,
  onSaveProfile,
  onDeleteAccount,
}) => {
  const [view, setView] = useState<'profile' | 'delete'>('profile');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarPreview, setAvatarPreview] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [formError, setFormError] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const { firstName: fn, lastName: ln } = splitName(user.name);
    setView('profile');
    setFirstName(fn);
    setLastName(ln);
    setEmail(user.email);
    setPhone(user.phone ?? '');
    setAvatarPreview(user.avatar ?? '');
    setFormError('');
    setUploadError('');
    setShowSuccessToast(false);
  }, [isOpen, user]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (view === 'delete') {
          setView('profile');
        } else {
          onClose();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [isOpen, view, onClose]);

  if (!isOpen) return null;

  const processFile = (file: File) => {
    setUploadError('');
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setUploadError('Please upload an SVG, PNG, JPG, or GIF image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Image must be smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const combinedName = `${firstName.trim()} ${lastName.trim()}`.trim();

    if (!combinedName) {
      setFormError('Please enter your first name.');
      return;
    }
    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    onSaveProfile({
      name: combinedName,
      email: trimmedEmail,
      phone: phone.trim(),
      avatar: avatarPreview,
    });

    setShowSuccessToast(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setShowSuccessToast(false);
    }, 3500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          if (view === 'delete') setView('profile');
          else onClose();
        }
      }}
    >
      {/* Profile Updated Successfully Toast */}
      {showSuccessToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[70] w-[calc(100%-32px)] max-w-[440px] rounded-[8px] bg-[#e9fcf1] border border-[#8ce1aa] px-4 py-3.5 shadow-[0_12px_32px_rgba(16,24,40,0.14)] flex items-start gap-3"
        >
          <CheckCircle2
            className="w-[22px] h-[22px] text-[#079455] shrink-0 mt-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div className="flex-1 min-w-0">
            <p className="font-sans font-semibold text-[14px] leading-[20px] text-[#079455]">
              Profile Updated Successfully!
            </p>
            <p className="mt-0.5 font-sans text-[13px] leading-[18px] text-[#067647]">
              Your personal information has been updated.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSuccessToast(false)}
            aria-label="Dismiss notification"
            className="text-[#079455] hover:text-[#054f31] cursor-pointer p-0.5 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {view === 'delete' ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
          className="relative w-full max-w-[540px] rounded-[12px] bg-white shadow-[0_24px_64px_rgba(16,24,40,0.22)] px-6 py-8 sm:px-9 sm:py-9 text-center"
        >
          <button
            type="button"
            onClick={() => setView('profile')}
            aria-label="Close delete confirmation"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#667085] hover:text-[#101828] hover:bg-[#f2f4f7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
          </button>

          <div className="w-14 h-14 rounded-full bg-[#fff5f5] border border-[#fde4e4] mx-auto flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-[#cf1c25]" strokeWidth={1.9} aria-hidden="true" />
          </div>

          <h2
            id="delete-account-title"
            className="mt-5 font-sans font-bold text-[24px] sm:text-[26px] leading-[1.2] text-[#101828]"
          >
            Delete Account
          </h2>
          <p className="mt-3 font-sans text-[14.5px] sm:text-[15px] leading-[22px] sm:leading-[23px] text-[#667085] max-w-[430px] mx-auto">
            Permanently delete your ATIRC account and associated profile information. This action
            may affect your access to programmes, applications and other ATIRC services.
          </p>

          <div className="mt-6 rounded-[8px] bg-[#fdecec] px-4 py-3 font-sans text-[14px] sm:text-[14.5px] font-medium text-[#801719]">
            This action cannot be undone once completed.
          </div>

          <div className="mt-6 pt-6 border-t border-[#eaecf0] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('profile')}
              className="h-[46px] px-8 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[15px] font-semibold text-[#344054] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onDeleteAccount}
              className="h-[46px] px-8 rounded-[8px] bg-[#f31f27] hover:bg-[#d91720] active:bg-[#b81219] font-sans text-[15px] font-semibold text-white transition-colors cursor-pointer"
            >
              Delete My Account
            </button>
          </div>
        </div>
      ) : (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="your-profile-title"
          className="relative w-full max-w-[760px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[12px] bg-white shadow-[0_24px_64px_rgba(16,24,40,0.2)]"
        >
          {/* Top Modal Header */}
          <div className="flex items-center justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-[#f2f4f7]">
            <h2
              id="your-profile-title"
              className="font-sans font-semibold text-[22px] sm:text-[24px] leading-[1.2] text-[#101828]"
            >
              Your Profile
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile modal"
              className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-[#667085] hover:text-[#101828] hover:bg-[#f2f4f7] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSave} noValidate className="px-6 sm:px-8 pt-6 pb-7">
            <h3 className="font-sans font-semibold text-[18px] leading-[26px] text-[#101828]">
              Personal info
            </h3>
            <p className="mt-1 font-sans text-[14px] leading-[20px] text-[#667085]">
              Update your photo and personal details here.
            </p>

            {/* Inner Bordered Form Card */}
            <div className="mt-5 rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
              <div className="p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                  <div>
                    <label
                      htmlFor="profile-first-name"
                      className="block font-sans text-[13.5px] font-medium text-[#344054] mb-1.5"
                    >
                      First Name
                    </label>
                    <input
                      id="profile-first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Enter your first name"
                      className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#d0d5dd] bg-white font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-last-name"
                      className="block font-sans text-[13.5px] font-medium text-[#344054] mb-1.5"
                    >
                      Last Name
                    </label>
                    <input
                      id="profile-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Enter your last name"
                      className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#d0d5dd] bg-white font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-email"
                      className="block font-sans text-[13.5px] font-medium text-[#344054] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Enter your email address"
                      className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#d0d5dd] bg-white font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-phone"
                      className="block font-sans text-[13.5px] font-medium text-[#344054] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <div className="flex items-center h-[46px] rounded-[8px] border border-[#d0d5dd] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus-within:border-[#cf1c25] focus-within:ring-2 focus-within:ring-[#fee9ea] transition-colors overflow-hidden">
                      <span className="inline-flex items-center gap-2 pl-3 pr-2.5 h-full border-r border-[#e4e7ec] text-[13.5px] font-medium text-[#101828] whitespace-nowrap shrink-0">
                        <NigeriaFlag />
                        <span>+234</span>
                      </span>
                      <input
                        id="profile-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="000 - 000 - 000"
                        className="w-full h-full px-3.5 bg-transparent font-sans text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Avatar Preview + Upload Dropzone */}
                <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <div className="shrink-0">
                    {avatarPreview ? (
                      <img
                        src={avatarPreview}
                        alt={user.name}
                        className="w-[72px] h-[72px] rounded-full object-cover object-top border border-[#eaecf0]"
                      />
                    ) : (
                      <div className="w-[72px] h-[72px] rounded-full bg-[#f31f27] flex items-center justify-center text-white">
                        <User className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`flex-1 w-full rounded-[12px] border px-5 py-6 text-center transition-colors cursor-pointer ${
                      isDragging
                        ? 'border-[#cf1c25] bg-[#fff5f5]'
                        : 'border-[#eaecf0] bg-white hover:border-[#d0d5dd] hover:bg-[#fafafa]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/svg+xml,image/png,image/jpeg,image/gif"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    <div className="w-10 h-10 rounded-full bg-[#f2f4f7] ring-[6px] ring-[#f9fafb] mx-auto flex items-center justify-center text-[#475467]">
                      <UploadCloud className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-sans text-[14px] leading-[20px] text-[#475467]">
                      <span className="font-semibold text-[#801719]">Click to upload</span> or drag
                      and drop
                    </p>
                    <p className="mt-1 font-sans text-[12.5px] leading-[18px] text-[#667085]">
                      SVG, PNG, JPG or GIF (max. 800×400px)
                    </p>
                  </div>
                </div>

                {(formError || uploadError) && (
                  <p role="alert" className="mt-4 font-sans text-[13px] text-[#d92d20]">
                    {formError || uploadError}
                  </p>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="border-t border-[#eaecf0] px-5 sm:px-6 py-4 sm:py-5 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setView('delete')}
                  className="font-sans text-[14px] font-semibold text-[#801719] hover:text-[#cf1c25] transition-colors cursor-pointer self-center sm:self-auto"
                >
                  Delete Account
                </button>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 sm:flex-none h-[44px] px-7 rounded-[8px] border border-[#d0d5dd] bg-white hover:bg-[#f9fafb] font-sans text-[14.5px] font-semibold text-[#344054] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none h-[44px] px-7 rounded-[8px] bg-[#f31f27] hover:bg-[#d91720] active:bg-[#b81219] font-sans text-[14.5px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
