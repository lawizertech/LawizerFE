"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Volume2, VolumeX, X, ExternalLink, Loader2 } from "lucide-react";

/* ── Avatar color palette matching the reference ── */
const AVATAR_COLORS = [
  { bg: "bg-pink-500", text: "text-white" },
  { bg: "bg-blue-600", text: "text-white" },
  { bg: "bg-purple-500", text: "text-white" },
  { bg: "bg-emerald-500", text: "text-white" },
  { bg: "bg-amber-500", text: "text-white" },
  { bg: "bg-indigo-500", text: "text-white" },
  { bg: "bg-rose-500", text: "text-white" },
  { bg: "bg-teal-500", text: "text-white" },
];

interface TestimonialComment {
  name: string;
  initials: string;
  role: string;
  comment: string;
  rating: number;
  instagramUrl?: string;
  shortcode?: string;
  serviceTag?: string;
}

interface InstagramMediaInfo {
  shortcode: string;
  videoUrl: string | null;
  thumbnailUrl: string | null;
  embedUrl: string;
}

const comments: TestimonialComment[] = [
  {
    name: "Arkajit Dey",
    initials: "A",
    role: "Founder, ESTD Calcutta",
    comment:
      "Smooth, affordable, and completely hassle-free journey getting my business registration and FSSAI license in Kolkata with Lawizer.",
    rating: 5,
    instagramUrl: "https://www.instagram.com/p/DgCp-2KS_hn/",
    shortcode: "DgCp-2KS_hn",
    serviceTag: "Business Registration & FSSAI",
  },
  {
    name: "Saurabh Gupta",
    initials: "S",
    role: "Founder, TechNova",
    comment: "Very helpful and systematic way of doing things. Company registration was completed smoothly.",
    rating: 5,
  },
  {
    name: "Mohit Jain",
    initials: "M",
    role: "E-commerce Seller",
    comment: "The team providing best customer support with best overall experience. Highly recommended!",
    rating: 5,
  },
  {
    name: "Vinay Kumar",
    initials: "V",
    role: "Startup Founder",
    comment: "Trademark registration filing was great. Thank you! The process was completely hassle-free.",
    rating: 5,
  },
  {
    name: "Kumary Shanky G S",
    initials: "K",
    role: "Business Owner",
    comment: "Excellent service. Thank you so much Lawizer. Got my GST registration done in just 3 days.",
    rating: 5,
  },
  {
    name: "Seema Patel",
    initials: "S",
    role: "Freelance Designer",
    comment: "Good communication, good process. I am very satisfied with the ITR filing service.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    initials: "R",
    role: "CEO, Verma Foods",
    comment: "Lawizer made my company registration so easy! Got my incorporation certificate in just a week.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    initials: "P",
    role: "E-commerce Seller",
    comment: "GST registration was a breeze. Their support team was available on WhatsApp at every step.",
    rating: 5,
  },
  {
    name: "Amit Desai",
    initials: "A",
    role: "CEO, Desai Foods",
    comment: "Filed my trademark through them. Very transparent pricing and excellent dashboard to track progress.",
    rating: 5,
  },
];

export function CommentsSection() {
  const [activeVideo, setActiveVideo] = useState<{
    item: TestimonialComment;
    locked: boolean;
  } | null>(null);
  const [mediaCache, setMediaCache] = useState<Record<string, InstagramMediaInfo>>({});
  const [isLoadingMedia, setIsLoadingMedia] = useState(false);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleHoverClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveVideo((cur) => (cur && !cur.locked ? null : cur));
    }, 180);
  };

  // Preload Instagram media details for any testimonial with a shortcode
  useEffect(() => {
    const shortcodes = Array.from(
      new Set(comments.map((c) => c.shortcode).filter((s): s is string => Boolean(s)))
    );
    if (shortcodes.length === 0) return;

    setIsLoadingMedia(true);
    Promise.all(
      shortcodes.map((sc) =>
        fetch(`/api/instagram-video?shortcode=${encodeURIComponent(sc)}`, { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
      )
    ).then((results) => {
      const next: Record<string, InstagramMediaInfo> = {};
      results.forEach((data) => {
        if (data?.shortcode) next[data.shortcode] = data;
      });
      setMediaCache(next);
      setIsLoadingMedia(false);
    });
  }, []);

  // Escape closes locked or open preview window
  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  const handleCardMouseEnter = (item: TestimonialComment) => {
    if (!item.shortcode) return;
    cancelCloseTimer();
    setUseIframeFallback(false);
    setActiveVideo((cur) => {
      if (cur?.locked) return cur;
      return { item, locked: false };
    });
  };

  const handleCardClick = (item: TestimonialComment) => {
    if (!item.shortcode) return;
    cancelCloseTimer();
    setUseIframeFallback(false);
    setIsMuted(false);
    setActiveVideo({ item, locked: true });
  };

  const activeMedia = activeVideo?.item.shortcode
    ? mediaCache[activeVideo.item.shortcode]
    : undefined;

  return (
    <section className="bg-gray-50/80 py-3 md:py-4 overflow-hidden border-b border-gray-100">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex overflow-hidden"
        >
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-gray-50/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-gray-50/80 to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex w-max transform-gpu will-change-transform"
            animate={activeVideo ? undefined : { x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 35, repeat: Infinity }}
          >
            {[...comments, ...comments].map((item, index) => {
              const colorIdx = index % AVATAR_COLORS.length;
              const avatarColor = AVATAR_COLORS[colorIdx];
              const hasVideo = Boolean(item.shortcode);

              return (
                <div
                  key={index}
                  onMouseEnter={() => handleCardMouseEnter(item)}
                  onMouseLeave={() => {
                    if (hasVideo) scheduleHoverClose();
                  }}
                  onClick={() => handleCardClick(item)}
                  className={`bg-white p-4 sm:p-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border min-w-[280px] w-[280px] sm:min-w-[320px] sm:w-[320px] flex-shrink-0 mr-3 sm:mr-4 transition-all duration-300 flex flex-col ${
                    hasVideo
                      ? "border-rose-200/80 hover:border-brand-red/50 hover:shadow-[0_8px_26px_rgba(202,45,66,0.12)] cursor-pointer"
                      : "border-gray-100 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)]"
                  }`}
                >
                  {/* Header: Avatar + Name + Stars */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full ${avatarColor.bg} ${avatarColor.text} flex items-center justify-center font-bold text-[15px] sm:text-[16px] shrink-0 shadow-xs`}>
                      {item.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1.5">
                        <h4 className="font-bold text-gray-900 text-[13px] leading-snug truncate">
                          {item.name}
                        </h4>
                        {hasVideo && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white text-[9.5px] font-bold tracking-wide shrink-0 shadow-xs">
                            <Play className="w-2.5 h-2.5 fill-current" />
                            Video
                          </span>
                        )}
                      </div>
                      {/* Star rating */}
                      <div className="flex items-center gap-1 mt-0.5">
                        <div className="flex text-yellow-400">
                          {[...Array(item.rating)].map((_, i) => (
                            <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Comment text */}
                  <p className="text-gray-600 text-[13px] leading-relaxed flex-1">
                    <span className="text-brand-red font-bold mr-0.5">❝</span>
                    {item.comment}
                  </p>

                  {/* Footer: Role + Video hint */}
                  <div className="mt-3 pt-2.5 border-t border-gray-50 flex items-center justify-between gap-2">
                    <p className="text-[11px] text-gray-400 font-medium truncate">{item.role}</p>
                    {hasVideo && (
                      <span className="text-[10px] font-semibold text-brand-red shrink-0">
                        Hover to preview
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* ── Centered Small Instagram Video Preview Window (portaled above navbar stacking context & shifted below navbar) ── */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeVideo && (
              <>
                {/* Click-outside backdrop only when clicked/locked so hover doesn't trap cursor */}
                {activeVideo.locked && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setActiveVideo(null)}
                    className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-xs"
                  />
                )}

                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 12 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  onMouseEnter={cancelCloseTimer}
                  onMouseLeave={() => {
                    if (!activeVideo.locked) scheduleHoverClose();
                  }}
                  onClick={() => {
                    if (!activeVideo.locked) {
                      setIsMuted(false);
                      setActiveVideo({ ...activeVideo, locked: true });
                    }
                  }}
                  className="fixed left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-[100] w-[260px] sm:w-[300px] max-h-[80vh] rounded-[24px] overflow-hidden bg-slate-950 text-white border border-white/20 shadow-[0_28px_70px_rgba(15,23,42,0.45)] flex flex-col"
                >
              {/* Window Top Bar */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-900/95 border-b border-white/10">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {activeVideo.item.name}
                  </div>
                  <div className="text-[10px] text-slate-300 truncate">
                    {activeVideo.item.serviceTag || activeVideo.item.role}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {activeMedia?.videoUrl && !useIframeFallback && (
                    <button
                      type="button"
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMuted((m) => !m);
                      }}
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5 text-white" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Close video preview"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveVideo(null);
                    }}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </div>

              {/* Vertical Video Player Frame (9:16 Reels format) */}
              <div className="relative w-full aspect-[9/14] bg-black flex items-center justify-center overflow-hidden">
                {activeMedia?.videoUrl && !useIframeFallback ? (
                  <video
                    key={`${activeMedia.shortcode}-${isMuted ? "muted" : "unmuted"}`}
                    src={activeMedia.videoUrl}
                    poster={activeMedia.thumbnailUrl || undefined}
                    autoPlay
                    loop
                    playsInline
                    muted={isMuted}
                    controls={activeVideo.locked}
                    onError={() => setUseIframeFallback(true)}
                    className="w-full h-full object-cover"
                  />
                ) : activeVideo.item.shortcode ? (
                  <iframe
                    src={`https://www.instagram.com/p/${activeVideo.item.shortcode}/embed/`}
                    className="w-full h-full border-0 bg-white"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    title={`${activeVideo.item.name} testimonial video`}
                  />
                ) : isLoadingMedia ? (
                  <Loader2 className="w-6 h-6 animate-spin text-white/70" />
                ) : null}
              </div>

              {/* Footer Action */}
              <div className="px-3.5 py-2.5 bg-slate-900/95 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-[10px] text-slate-300 font-medium">
                  {activeVideo.locked ? "Client Video Story" : "Click to lock & unmute"}
                </span>
                {activeVideo.item.instagramUrl && (
                  <a
                    href={activeVideo.item.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[10.5px] font-bold text-rose-300 hover:text-rose-200 transition-colors"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
