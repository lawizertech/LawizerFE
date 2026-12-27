"use client";

import { motion } from "framer-motion";
import {
  Trees,
  GraduationCap,
  HeartHandshake,
  Building2,
  Droplets,
  HandHeart,
  Sparkles,
  Scale,
} from "lucide-react";
import { DEFAULT_NGO_DRIVE_ITEMS } from "@/lib/hero-gallery-config";
import { DriveMediaShowcase } from "./DriveMediaShowcase";

interface ImpactStat {
  value: string;
  label: string;
  detail: string;
  icon: typeof Trees;
  accent: string;
  bgSoft: string;
}

const IMPACT_STATS: ImpactStat[] = [
  {
    value: "500+",
    label: "Trees Planted",
    detail: "Urban greening & sapling drives",
    icon: Trees,
    accent: "text-emerald-600",
    bgSoft: "bg-emerald-50 border-emerald-100",
  },
  {
    value: "200+",
    label: "Students Schooled",
    detail: "Education, books & mentorship",
    icon: GraduationCap,
    accent: "text-sky-600",
    bgSoft: "bg-sky-50 border-sky-100",
  },
  {
    value: "50+",
    label: "NGO Events Sponsored",
    detail: "Blood camps & poverty drives",
    icon: HeartHandshake,
    accent: "text-brand-red",
    bgSoft: "bg-rose-50 border-rose-100",
  },
  {
    value: "50+",
    label: "Businesses Started Free",
    detail: "Incorporated with ₹0 legal fees",
    icon: Building2,
    accent: "text-violet-600",
    bgSoft: "bg-violet-50 border-violet-100",
  },
];

const INITIATIVES = [
  { icon: Droplets, label: "Blood Donation Camps" },
  { icon: HandHeart, label: "Poverty Elimination Programmes" },
  { icon: Scale, label: "Pro Bono Startup Legal Aid" },
];

export function NgoWorkSection() {
  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-white via-slate-50/70 to-emerald-50/25 relative overflow-hidden border-y border-slate-100">
      {/* Subtle Apple-like ambient wash */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-100/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-rose-100/35 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ── LEFT HALF: NGO Stats & Founder Involvement ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-[11px] font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                Lawizer Social Impact &amp; NGO Work
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D0F14] leading-[1.15] tracking-tight">
                Giving back on the ground.{" "}
                <span className="text-brand-red">Led from the front.</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Beyond legal tech, our founder{" "}
                <span className="font-bold text-slate-900">Sagnik Bhattacharya</span>{" "}
                personally steps onto the ground with partner NGOs — driving tree plantations,
                education, blood donation camps, poverty elimination programmes, and helping
                first-time founders incorporate{" "}
                <span className="font-semibold text-slate-800">without any legal fees</span>.
              </p>
            </div>

            {/* 2x2 Impact Stats Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {IMPACT_STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="group bg-white/95 backdrop-blur-sm border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-3.5"
                  >
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${stat.bgSoft} ${stat.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-2xl sm:text-[26px] font-black text-slate-900 leading-none tracking-tight">
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-[13px] font-bold text-slate-800 mt-1 leading-snug">
                        {stat.label}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {stat.detail}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Initiatives Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {INITIATIVES.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs"
                >
                  <Icon className="w-3.5 h-3.5 text-brand-red shrink-0" />
                  {label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT HALF: Live Google Drive NGO Photos & Videos Showcase ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <DriveMediaShowcase
              endpoint="/api/hero-gallery?section=ngo"
              initialItems={DEFAULT_NGO_DRIVE_ITEMS}
              variant="ngo"
              rotationMode="pingpong"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
