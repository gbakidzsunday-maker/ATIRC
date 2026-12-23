import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Play, X } from 'lucide-react';
import { EyebrowChip } from './EyebrowChip';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/gallery';

interface GalleryPageProps {
  onNavigate?: (href: string) => void;
}

type MediaTab = 'image' | 'video';

const GalleryImage: React.FC<{
  photo: GalleryPhoto;
  className?: string;
  hoverZoom?: boolean;
}> = ({ photo, className = '', hoverZoom = true }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#2d0a0c] via-[#5c1116] to-[#1a0506] flex flex-col items-center justify-center p-6 text-center text-white ${className}`}
      >
        <ImageIcon className="w-8 h-8 text-white/70 mb-2" aria-hidden="true" />
        <p className="font-sans font-semibold text-[14px] leading-snug">{photo.title}</p>
        <p className="mt-1 font-sans text-[12px] text-white/75">{photo.date}</p>
      </div>
    );
  }

  return (
    <img
      src={photo.image}
      alt={photo.alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ objectPosition: photo.objectPosition ?? 'center center' }}
      className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
        photo.trimRightEdge
          ? `origin-left scale-[1.1] ${hoverZoom ? 'group-hover:scale-[1.15]' : ''}`
          : hoverZoom
            ? 'group-hover:scale-[1.04]'
            : ''
      } ${className}`}
    />
  );
};

/**
 * Repeats the Figma editorial row cadence:
 * Row A (3 items): equal 3-up landscape row (4 + 4 + 4)
 * Row B (3 items): portrait + portrait + wide landscape (3 + 3 + 6)
 * Row C (3 items): equal 3-up landscape row (4 + 4 + 4)
 * Row D (3 items): wide landscape + portrait + portrait (6 + 3 + 3)
 */
const getGridPlacement = (index: number) => {
  const rowIndex = Math.floor(index / 3);
  const colIndex = index % 3;
  const pattern = rowIndex % 4;

  if (pattern === 0 || pattern === 2) {
    return 'sm:col-span-6 lg:col-span-4 aspect-[4/3]';
  }
  if (pattern === 1) {
    if (colIndex === 2) {
      return 'sm:col-span-12 lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-[360px]';
    }
    return 'sm:col-span-6 lg:col-span-3 aspect-[4/5] lg:aspect-auto lg:h-[360px]';
  }
  // pattern === 3
  if (colIndex === 0) {
    return 'sm:col-span-12 lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-[360px]';
  }
  return 'sm:col-span-6 lg:col-span-3 aspect-[4/5] lg:aspect-auto lg:h-[360px]';
};

export const GalleryPage: React.FC<GalleryPageProps> = () => {
  const [activeTab, setActiveTab] = useState<MediaTab>('image');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    return GALLERY_PHOTOS.filter((item) =>
      activeTab === 'video' ? item.mediaType === 'video' : item.mediaType !== 'video'
    );
  }, [activeTab]);

  const activeItem =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  const handleTabChange = (tab: MediaTab) => {
    setActiveTab(tab);
    setLightboxIndex(null);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  };

  const showNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => {
          if (prev === null || visibleItems.length === 0) return null;
          return (prev - 1 + visibleItems.length) % visibleItems.length;
        });
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => {
          if (prev === null || visibleItems.length === 0) return null;
          return (prev + 1) % visibleItems.length;
        });
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const getEmbedUrl = (url: string) => {
    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch) {
      return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
    }
    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }
    return null;
  };

  return (
    <div className="w-full bg-white text-[#101828]">
      {/* Wave-Pattern Hero Header matching Figma */}
      <section className="relative w-full overflow-hidden -mt-[76px] sm:-mt-[88px] pt-[128px] sm:pt-[156px] pb-14 sm:pb-20 bg-[#fffaf9]">
        <img
          src="/assets/aistudio/image_4f4ae0b3.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-95"
        />

        <div className="relative z-10 w-full max-w-[780px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          <EyebrowChip
            surface="white"
            className="mb-5 sm:mb-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)]"
          >
            ATIRC GALLERY
          </EyebrowChip>

          <h1
            style={{ textWrap: 'balance' }}
            className="font-display font-bold text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.16] tracking-[-0.02em] text-[#101828] mb-3.5 sm:mb-4"
          >
            A Look Into Life at{' '}
            <span className="text-[#cf1c25]">ATIRC</span>
          </h1>

          <p className="max-w-[590px] font-sans font-normal text-[14.5px] sm:text-[16.5px] leading-[23px] sm:leading-[26px] text-[#344054]">
            Explore moments, people and experiences that bring ATIRC&apos;s work to life.
            Take a look at our programmes, events, learning activities and innovation
            projects.
          </p>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="w-full py-12 sm:py-16 lg:py-20">
        <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 md:px-10">
          {/* Heading with vertical crimson accent line */}
          <div className="flex items-center gap-3 mb-6 sm:mb-7">
            <span
              aria-hidden="true"
              className="inline-block w-[3px] h-[28px] sm:h-[32px] bg-[#7f1116] shrink-0"
            />
            <h2 className="font-sans font-bold text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.02em] text-[#101828]">
              Gallery
            </h2>
          </div>

          {/* Segmented Image / Video Toggle */}
          <div
            role="tablist"
            aria-label="Gallery media type"
            className="inline-flex items-center p-1.5 rounded-[6px] bg-[#f4f5f7] mb-7 sm:mb-8"
          >
            {(['image', 'video'] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab)}
                  className={`min-w-[112px] sm:min-w-[126px] px-5 py-2.5 rounded-[4px] font-sans text-[14px] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7f1116]/40 ${
                    isActive
                      ? 'bg-[#7f1116] text-white shadow-[0_2px_8px_rgba(127,17,22,0.22)]'
                      : 'text-[#344054] hover:text-[#101828]'
                  }`}
                >
                  {tab === 'image' ? 'Image' : 'Video'}
                </button>
              );
            })}
          </div>

          {/* Gallery Media Grid */}
          {visibleItems.length === 0 ? (
            <div className="w-full py-20 text-center rounded-[4px] bg-[#fafafa] border border-[#eaecf0]">
              <ImageIcon className="w-9 h-9 text-[#98a2b3] mx-auto mb-3" aria-hidden="true" />
              <p className="font-sans font-semibold text-[16px] text-[#101828]">
                No items available yet
              </p>
              <p className="mt-1 font-sans text-[14px] text-[#667085]">
                Check back soon for new ATIRC {activeTab === 'video' ? 'videos' : 'photos'}.
              </p>
            </div>
          ) : activeTab === 'image' ? (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5">
              {visibleItems.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`group relative w-full overflow-hidden rounded-[2px] bg-[#f2f4f7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7f1116] focus-visible:ring-offset-2 ${getGridPlacement(index)}`}
                >
                  <GalleryImage photo={photo} />

                  {/* Centered dark scrim overlay with Title & Date on hover / focus */}
                  <div className="absolute inset-0 bg-black/52 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-5 text-center">
                    <h3 className="font-sans font-semibold text-[16px] sm:text-[18px] leading-snug text-white">
                      {photo.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[12.5px] sm:text-[13.5px] text-white/90">
                      {photo.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative w-full aspect-[16/10] overflow-hidden rounded-[2px] bg-[#140708] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7f1116] focus-visible:ring-offset-2"
                >
                  <GalleryImage photo={item} />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/32 group-hover:bg-black/50 transition-colors duration-200"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <span className="w-14 h-14 rounded-full bg-black/55 backdrop-blur-sm text-white flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.35)] group-hover:scale-105 transition-transform duration-200">
                      <Play className="w-6 h-6 fill-white ml-0.5" aria-hidden="true" />
                    </span>
                  </span>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-left bg-gradient-to-t from-black/82 via-black/35 to-transparent">
                    <h3 className="font-sans font-semibold text-[15.5px] leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-sans text-[12.5px] text-white/85">
                      <span>{item.date}</span>
                      {item.duration && (
                        <>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span className="tabular-nums">{item.duration}</span>
                        </>
                      )}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Fullscreen Media Viewer (Photo or Video) */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#3d3938]/76 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-y-auto"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          {/* Side Prev/Next buttons on desktop */}
          {visibleItems.length > 1 && (
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous item"
              className="hidden md:flex fixed left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          {visibleItems.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next item"
              className="hidden md:flex fixed right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          <div
            className="relative w-full max-w-[960px] flex flex-col"
            onMouseDown={(e) => e.stopPropagation()}
          >
            {/* Top-right × CLOSE trigger sitting just outside the media frame */}
            <div className="flex justify-end mb-3 sm:mb-4">
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close media viewer"
                className="inline-flex items-center gap-2 min-h-[40px] px-1 text-white hover:opacity-80 transition-opacity font-sans font-semibold text-[12px] tracking-[0.08em] uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-[6px]"
              >
                <X className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            {/* Single Rounded Photo or Video Frame */}
            <div className="relative w-full aspect-[16/10] max-h-[74vh] rounded-[12px] overflow-hidden bg-[#140708] shadow-[0_28px_80px_rgba(0,0,0,0.42)]">
              {activeItem.mediaType === 'video' ? (
                activeItem.videoUrl ? (
                  getEmbedUrl(activeItem.videoUrl) ? (
                    <iframe
                      src={getEmbedUrl(activeItem.videoUrl) ?? undefined}
                      title={activeItem.title}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <video
                      src={activeItem.videoUrl}
                      poster={activeItem.image}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover bg-black"
                    />
                  )
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center text-center px-6">
                    <img
                      src={activeItem.image}
                      alt={activeItem.alt}
                      className="absolute inset-0 w-full h-full object-cover opacity-45"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25"
                    />
                    <div className="relative z-10 max-w-[420px] flex flex-col items-center">
                      <span className="inline-flex items-center justify-center w-16 h-12 rounded-[10px] bg-[#f3212b] text-white mb-4 shadow-[0_8px_24px_rgba(243,33,43,0.4)]">
                        <Play className="w-6 h-6 fill-white ml-0.5" aria-hidden="true" />
                      </span>
                      <p className="font-sans text-[14px] leading-[22px] text-white/90">
                        This video will play here once the media link is connected.
                      </p>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-7 text-left">
                      <h2
                        id="lightbox-title"
                        className="font-sans font-semibold text-[18px] sm:text-[20px] leading-snug text-white"
                      >
                        {activeItem.title}
                      </h2>
                      <p className="mt-1.5 font-sans text-[13px] sm:text-[14px] text-white/90">
                        {activeItem.date}
                      </p>
                    </div>
                  </div>
                )
              ) : (
                <>
                  <GalleryImage photo={activeItem} hoverZoom={false} />

                  {/* Bottom gradient scrim with Title & Date inside the frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/88 via-black/42 to-transparent"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8">
                    <h2
                      id="lightbox-title"
                      className="font-sans font-semibold text-[18px] sm:text-[20px] leading-snug text-white"
                    >
                      {activeItem.title}
                    </h2>
                    <p className="mt-1.5 font-sans text-[13px] sm:text-[14px] text-white/90">
                      {activeItem.date}
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Compact mobile Prev/Next controls below the frame */}
            {visibleItems.length > 1 && (
              <div className="flex md:hidden items-center justify-between gap-3 pt-4">
                <button
                  type="button"
                  onClick={showPrev}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-black/30 active:bg-black/50 text-white font-sans text-[14px] font-medium cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <span className="font-sans text-[13px] text-white/85 tabular-nums px-1">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-black/30 active:bg-black/50 text-white font-sans text-[14px] font-medium cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
