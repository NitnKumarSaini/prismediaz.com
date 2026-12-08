"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { X, ChevronLeft, ChevronRight, MapPin, Camera, Play, Film, Image as ImageIcon } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import { GalleryHoverCard } from "@/components/animations/MotionPrimitives";
import { parseYouTubeUrl } from "@/utils/youtube";

export default function GalleryGrid({ items = [], videos = [] }) {
  const [mediaFilter, setMediaFilter] = useState("All"); // All | Photos | Videos
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const combinedMedia = useMemo(() => {
    const normalizedPhotos = items.map((item) => ({
      ...item,
      mediaType: "photo",
      displayImage: item.coverImage,
      displayAlt: item.coverAlt,
    }));

    const normalizedVideos = videos
      .map((video) => {
        const yt = parseYouTubeUrl(video.youtubeUrl);
        if (!yt) return null;
        return {
          ...video,
          mediaType: "video",
          displayImage: video.posterImage || yt.thumbnailUrl,
          displayAlt: video.posterAlt || video.title,
          embedUrl: yt.embedUrl,
          watchUrl: yt.watchUrl,
        };
      })
      .filter(Boolean);

    return [...normalizedPhotos, ...normalizedVideos];
  }, [items, videos]);

  const categories = useMemo(() => {
    const scoped =
      mediaFilter === "Photos"
        ? combinedMedia.filter((m) => m.mediaType === "photo")
        : mediaFilter === "Videos"
          ? combinedMedia.filter((m) => m.mediaType === "video")
          : combinedMedia;
    return ["All", ...Array.from(new Set(scoped.map((item) => item.category)))];
  }, [combinedMedia, mediaFilter]);

  const filtered = useMemo(() => {
    return combinedMedia.filter((item) => {
      if (mediaFilter === "Photos" && item.mediaType !== "photo") return false;
      if (mediaFilter === "Videos" && item.mediaType !== "video") return false;
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      return true;
    });
  }, [combinedMedia, mediaFilter, activeCategory]);

  const closeModal = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(
    () => setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );
  const showNext = useCallback(
    () => setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeModal, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Media Type Switcher */}
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by media format">
        {[
          { key: "All", label: `All Media (${combinedMedia.length})` },
          { key: "Photos", label: `Photos (${items.length})`, icon: ImageIcon },
          { key: "Videos", label: `YouTube Videos (${videos.length})`, icon: Film },
        ].map((tab) => {
          const Icon = tab.icon;
          const selected = mediaFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setMediaFilter(tab.key);
                setActiveCategory("All");
                setLightboxIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                selected
                  ? "bg-gold text-ink"
                  : "border border-border-warm bg-cream-dark/60 text-ink hover:border-ink"
              }`}
            >
              {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Category Filter */}
      <div role="tablist" aria-label="Filter gallery by category" className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isSelected = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                isSelected
                  ? "bg-ink text-cream"
                  : "border border-border-warm bg-white text-ink-muted hover:border-ink hover:text-ink"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => {
          const isVideo = item.mediaType === "video";
          return (
            <GalleryHoverCard key={item.id}>
              <article className="group overflow-hidden rounded-2xl border border-border-warm bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block w-full overflow-hidden text-left cursor-pointer"
                  aria-label={isVideo ? `Play YouTube video: ${item.title}` : `Open ${item.title} in lightbox`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-cream-dark">
                    <SmartImage
                      src={item.displayImage}
                      alt={item.displayAlt}
                      width={item.width || 1200}
                      height={item.height || 800}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  {isVideo && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors group-hover:bg-ink/35"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/95 text-ink shadow-lg transition-transform duration-200 group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6 fill-ink" />
                        </span>
                      </span>
                      <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-cream">
                        YouTube · {item.durationLabel || "HD"}
                      </span>
                    </>
                  )}
                </button>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-gold">
                    <span>{isVideo ? `${item.category} Film` : item.category}</span>
                    <span className="flex items-center gap-1 text-ink-muted">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.story}</p>
                </div>
              </article>
            </GalleryHoverCard>
          );
        })}
      </div>

      {/* Unified Photo + Deferred YouTube Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/92 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-ink text-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-cream hover:bg-ink cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-black">
              {activeItem.mediaType === "video" ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={activeItem.embedUrl}
                    title={activeItem.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <img
                  src={activeItem.displayImage}
                  alt={activeItem.displayAlt}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="max-h-[70vh] w-full object-contain"
                />
              )}

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/75 p-2 text-cream hover:bg-ink cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/75 p-2 text-cream hover:bg-ink cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="font-serif text-xl font-medium">{activeItem.title}</h4>
                <p className="text-xs text-cream/75">{activeItem.location}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <p className="flex items-center gap-1.5 text-xs text-gold-light">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeItem.cameraNote}
                </p>
                {activeItem.mediaType === "video" && (
                  <a
                    href={activeItem.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-cream underline decoration-gold/60 underline-offset-4 hover:text-gold-light"
                  >
                    Watch on YouTube
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
