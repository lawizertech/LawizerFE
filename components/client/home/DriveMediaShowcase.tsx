"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import { HeroGalleryImage } from "@/lib/hero-gallery-config";

interface DriveMediaShowcaseProps {
  endpoint: string;
  initialItems: HeroGalleryImage[];
  variant?: "hero" | "ngo";
  rotationMode?: "loop" | "pingpong";
  headerStrip?: React.ReactNode;
}

/**
 * Apple-style rotating media gallery backed by Google Drive photos & videos.
 * Only the frontmost active card zooms/expands on hover; clicking opens a full lightbox.
 */
export function DriveMediaShowcase({
  endpoint,
  initialItems,
  variant = "hero",
  rotationMode = "loop",
  headerStrip,
}: DriveMediaShowcaseProps) {
  const [items, setItems] = useState<HeroGalleryImage[]>(initialItems);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFrontHovered, setIsFrontHovered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedVideoIds, setFailedVideoIds] = useState<Record<string, boolean>>({});
  const pingPongDirRef = useRef<1 | -1>(1);

  // Always fetch fresh Google Drive media with no-store cache
  useEffect(() => {
    let mounted = true;
    fetch(endpoint, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && Array.isArray(data?.images) && data.images.length > 0) {
          setItems(data.images);
          setActiveIndex(0);
        }
      })
      .catch(() => {
        // Keep initial Drive-backed items on transient network error
      });
    return () => {
      mounted = false;
    };
  }, [endpoint]);

  const total = items.length;

  useEffect(() => {
    if (isPaused || lightboxIndex !== null || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        if (rotationMode === "pingpong") {
          if (prev >= total - 1) pingPongDirRef.current = -1;
          else if (prev <= 0) pingPongDirRef.current = 1;
          return (prev + pingPongDirRef.current + total) % total;
        }
        return (prev + 1) % total;
      });
    }, variant === "hero" ? 3200 : 3400);

    return () => clearInterval(timer);
  }, [isPaused, lightboxIndex, total, rotationMode, variant]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i === null ? 0 : (i + 1) % total));
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i === null ? 0 : (i - 1 + total) % total));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, total]);

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const isHero = variant === "hero";
  const stageHeightClass = isHero
    ? "h-[225px] sm:h-[250px] lg:h-[245px]"
    : "h-[330px] sm:h-[400px] lg:h-[420px]";
  const cardSizeClass = isHero
    ? "w-[76%] sm:w-[74%] h-[205px] sm:h-[230px] lg:h-[228px] rounded-2xl"
    : "w-[76%] sm:w-[72%] h-[280px] sm:h-[340px] lg:h-[360px] rounded-[28px]";

  const goPrev = () => {
    pingPongDirRef.current = -1;
    setActiveIndex(prevIndex);
  };

  const goNext = () => {
    pingPongDirRef.current = 1;
    setActiveIndex(nextIndex);
  };

  const slots =
    total === 1
      ? [{ index: 0, slot: "active" as const }]
      : total === 2
        ? [
            { index: nextIndex, slot: "next" as const },
            { index: activeIndex, slot: "active" as const },
          ]
        : [
            { index: prevIndex, slot: "prev" as const },
            { index: nextIndex, slot: "next" as const },
            { index: activeIndex, slot: "active" as const },
          ];

  const lightboxItem = lightboxIndex !== null ? items[lightboxIndex] : undefined;

  return (
    <>
      <div
        className="w-full h-full flex flex-col items-center justify-between"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setIsFrontHovered(false);
        }}
      >
        {headerStrip}

        <div className={`relative w-full ${stageHeightClass} flex items-center justify-center select-none`}>
          {slots.map(({ index, slot }) => {
            const media = items[index];
            if (!media) return null;
            const isActive = slot === "active";
            const hovered = isActive && isFrontHovered;
            const isVideo = media.mediaType === "video";
            const canStreamVideo = isVideo && Boolean(media.videoSrc) && !failedVideoIds[media.id];

            const targetX = slot === "active" ? "0%" : slot === "prev" ? "-33%" : "33%";
            const targetScale = isActive
              ? hovered
                ? isHero
                  ? 1.06
                  : 1.07
                : 1
              : 0.82;
            const targetRotateY = slot === "active" ? 0 : slot === "prev" ? 8 : -8;

            return (
              <motion.div
                key={`${slot}-${media.id}`}
                initial={false}
                animate={{
                  x: targetX,
                  scale: targetScale,
                  opacity: isActive ? 1 : 0.62,
                }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  zIndex: isActive ? 30 : 10,
                  transformPerspective: 1200,
                  rotateY: targetRotateY,
                }}
                onMouseEnter={() => {
                  if (isActive) setIsFrontHovered(true);
                }}
                onMouseLeave={() => {
                  if (isActive) setIsFrontHovered(false);
                }}
                onClick={() => {
                  if (isActive) {
                    setLightboxIndex(index);
                  } else if (slot === "prev") {
                    goPrev();
                  } else {
                    goNext();
                  }
                }}
                className={`group absolute ${cardSizeClass} overflow-hidden cursor-pointer border transition-shadow duration-500 ${
                  isActive
                    ? isHero
                      ? "border-white shadow-[0_18px_42px_rgba(15,23,42,0.16)] hover:shadow-[0_26px_58px_rgba(202,45,66,0.18)]"
                      : "border-white/80 shadow-[0_24px_60px_rgba(15,23,42,0.18)] hover:shadow-[0_32px_72px_rgba(15,23,42,0.28)]"
                    : "border-white/75 shadow-[0_10px_24px_rgba(15,23,42,0.10)]"
                } bg-slate-900`}
              >
                {isActive && canStreamVideo ? (
                  <video
                    src={media.videoSrc}
                    poster={media.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    onError={() =>
                      setFailedVideoIds((prev) => ({ ...prev, [media.id]: true }))
                    }
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                      hovered ? "scale-110" : "scale-100"
                    }`}
                  />
                ) : (
                  <img
                    src={media.src}
                    alt={media.alt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                      hovered ? "scale-110" : "scale-100"
                    }`}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-slate-900 text-[10px] font-bold tracking-wide shadow-xs">
                    {isVideo ? (
                      <Play className="w-2.5 h-2.5 fill-brand-red text-brand-red shrink-0" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" />
                    )}
                    {media.tag}
                  </span>

                  {isActive && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                      <Maximize2 className="w-2.5 h-2.5" />
                      {isVideo ? "Watch" : "Zoom"}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-3.5 right-3.5 text-white pointer-events-none text-left">
                  <h3 className={`${isHero ? "text-xs sm:text-[13px]" : "text-sm sm:text-base"} font-bold leading-snug drop-shadow-xs`}>
                    {media.title}
                  </h3>
                  {!isHero && media.caption && (
                    <p className="text-[11px] sm:text-xs text-white/85 leading-snug mt-0.5 line-clamp-2">
                      {media.caption}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}

          {total > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous media"
                onClick={goPrev}
                className="hidden sm:flex absolute left-1 z-40 w-8 h-8 rounded-full bg-white/95 hover:bg-white backdrop-blur-md border border-slate-200 shadow-md items-center justify-center text-slate-700 hover:text-brand-red transition-all hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next media"
                onClick={goNext}
                className="hidden sm:flex absolute right-1 z-40 w-8 h-8 rounded-full bg-white/95 hover:bg-white backdrop-blur-md border border-slate-200 shadow-md items-center justify-center text-slate-700 hover:text-brand-red transition-all hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {total > 1 && (
          <div className="flex items-center gap-1.5 mt-2">
            {items.map((media, idx) => (
              <button
                key={media.id}
                type="button"
                aria-label={`View ${media.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? isHero
                      ? "w-6 bg-brand-red"
                      : "w-7 bg-slate-900"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
            {!isHero && (
              <span className="ml-2 text-[11px] font-medium text-slate-400 hidden sm:inline">
                Hover to zoom · Click to expand
              </span>
            )}
          </div>
        )}
      </div>

      {/* ── Expanded Photo & Video Lightbox Modal (portaled above navbar stacking context & shifted downward) ── */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && lightboxItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex items-start sm:items-center justify-center px-4 sm:px-8 pt-24 sm:pt-28 pb-6 overflow-y-auto"
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-2xl w-full rounded-[28px] overflow-hidden bg-slate-950 border border-white/15 shadow-2xl my-auto"
                >
                  <button
                    type="button"
                    aria-label="Close expanded media"
                    onClick={() => setLightboxIndex(null)}
                    className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="relative aspect-[16/10] max-h-[60vh] w-full bg-black flex items-center justify-center">
                    {lightboxItem.mediaType === "video" ? (
                      lightboxItem.videoSrc && !failedVideoIds[lightboxItem.id] ? (
                        <video
                          key={lightboxItem.id}
                          src={lightboxItem.videoSrc}
                          poster={lightboxItem.src}
                          controls
                          autoPlay
                          playsInline
                          onError={() =>
                            setFailedVideoIds((prev) => ({ ...prev, [lightboxItem.id]: true }))
                          }
                          className="w-full h-full object-contain bg-black"
                        />
                      ) : (
                        <iframe
                          src={lightboxItem.previewUrl || `https://drive.google.com/file/d/${lightboxItem.id}/preview`}
                          className="w-full h-full border-0"
                          allow="autoplay"
                          allowFullScreen
                          title={lightboxItem.title}
                        />
                      )
                    ) : (
                      <img
                        src={lightboxItem.src}
                        alt={lightboxItem.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain bg-slate-950"
                      />
                    )}

                    {total > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous media"
                          onClick={() => setLightboxIndex((lightboxIndex - 1 + total) % total)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next media"
                          onClick={() => setLightboxIndex((lightboxIndex + 1) % total)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 bg-slate-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-rose-300 mb-1">
                        {lightboxItem.tag}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold">{lightboxItem.title}</h3>
                      {lightboxItem.caption && (
                        <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                          {lightboxItem.caption}
                        </p>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-slate-400 shrink-0">
                      {lightboxIndex + 1} / {total}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
