import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Sparkles, BookOpen } from "lucide-react";

export type HackathonProject = {
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  description: string;
  tech: string[];
  link: string;
  accent: string;
  tabColor: string;
  highlights: string[];
};

const PROJECTS: HackathonProject[] = [
  {
    index: "01",
    title: "PRAMĀN",
    subtitle: "Centralised Digital Platform for HEI Student Records",
    year: "2025",
    role: "Smart India Hackathon '25",
    description:
      "PRAMĀN is a centralized platform designed to modernize how academic institutions manage student achievements by replacing manual paperwork with a streamlined verification workflow.\n\n[ Student Submits Certificate ] ➔ [ Admin Reviews & Authenticates ] ➔ [ Verified Profile & Instant Audit Reports Generated ]\n\nThis automates institutional compliance while providing students with employer-ready credentials.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "AWS S3", "Postman"],
    link: "#",
    accent: "#8b1e3f",
    tabColor: "#f472b6", // pink tab
    highlights: ["SIH '25 National Selection", "Full Stack Workflow", "AWS Cloud Storage", "Institutional Audits"],
  },
  {
    index: "02",
    title: "Kintsugi Journal",
    subtitle: "A mindful reading & writing companion",
    year: "2024",
    role: "Product Design & Dev",
    description:
      "An app that treats broken drafts as beautiful. Golden seam typography, gentle streaks, and a library that reads like a museum vitrine.\n\nCrafted with tactile micro-interactions and dark-mode elegance for continuous creative flow.",
    tech: ["React Native", "Expo", "Reanimated", "TypeScript"],
    link: "#",
    accent: "#e11d48",
    tabColor: "#fb7185", // rose tab
    highlights: ["Golden Seam Typography", "Tactile Micro-interactions", "Mindful UX"],
  },
  {
    index: "03",
    title: "Aperture Atlas",
    subtitle: "Interactive photography archive & visual atlas",
    year: "2024",
    role: "Creative Development",
    description:
      "A cartography of light — an infinite scroll archive stitched from analog scans, with WebGL grain and dynamic contact-sheets.\n\nFeatures custom shader transitions and spatially indexed image galleries.",
    tech: ["Three.js", "WebGL", "Astro", "Tailwind CSS"],
    link: "#",
    accent: "#be185d",
    tabColor: "#f43f5e", // red-rose tab
    highlights: ["WebGL Shaders", "Analog Scans", "Spatial Gallery"],
  },
  {
    index: "04",
    title: "Verse & Vellum",
    subtitle: "Poetry publishing & literary platform",
    year: "2023",
    role: "Full-stack Design",
    description:
      "A quiet home for contemporary poets. Serif-first typography, generous margins, and a submission workflow that respects the writer's craft.\n\nEmpowers emerging authors to self-publish minimalist digital broadsides.",
    tech: ["Remix", "Postgres", "Prisma", "Tailwind CSS"],
    link: "#",
    accent: "#9f1239",
    tabColor: "#fda4af", // blush pink tab
    highlights: ["Serif Typography", "Minimalist Layout", "Writer Workflow"],
  },
];

export function SpiralHackathonBook() {
  const [activePageIndex, setActivePageIndex] = useState(0);
  const total = PROJECTS.length;
  const currentProject = PROJECTS[activePageIndex];

  const next = () => setActivePageIndex((p) => Math.min(p + 1, total - 1));
  const prev = () => setActivePageIndex((p) => Math.max(p - 1, 0));

  // Touch swipe
  const startX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current == null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (dx < -40) next();
    else if (dx > 40) prev();
    startX.current = null;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-ink px-4 py-24 sm:px-10 sm:py-36"
    >
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(60% 40% at 50% 30%, rgba(244, 114, 182, 0.2), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.35em] text-rose">
              — Hackathons &amp; Projects Archive
            </p>
            <h2 className="font-display text-cream text-5xl leading-[0.95] sm:text-7xl">
              Turn the <em className="font-classy text-pink italic">page</em>.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-cream/70">
            A hand-bound spiral notebook archive. Click the binder tabs on the right, use the controls below, or press arrow keys to flip through.
          </p>
        </div>

        {/* Photorealistic Spiral Ring Binder Notebook Container (Matching Image 1) */}
        <div
          className="relative mx-auto w-full max-w-5xl"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Leather Ring-Binder Outer Casing (Pink leather jacket matching image 1) */}
          <div className="relative rounded-[28px] border border-rose-300/40 bg-gradient-to-r from-[#e8a2b5] via-[#f5c2cf] to-[#e49bb0] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.7)] sm:p-7">
            {/* Leather texture subtle border stitching */}
            <div className="pointer-events-none absolute inset-2.5 rounded-[22px] border border-dashed border-rose-900/20" />

            {/* Notebook White Paper Pages Container (Left Page + Center Spiral + Right Page + Right Tabs) */}
            <div className="relative flex min-h-[520px] w-full rounded-2xl bg-[#faf7f4] shadow-inner sm:min-h-[580px]">
              
              {/* LEFT PAGE */}
              <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-10 border-r border-stone-200 text-stone-900">
                {/* Paper page shadow gradient near center ring binder */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 w-12"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(0,0,0,0.06))",
                  }}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-rose-900">
                      CASE — {currentProject.index}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-stone-400">
                      {currentProject.year}
                    </span>
                  </div>

                  {/* Project Graphic Card on Page */}
                  <div
                    className="mt-6 aspect-[4/3] w-full overflow-hidden rounded-xl shadow-md transition-all duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${currentProject.accent}, #1f191b)`,
                    }}
                  >
                    <div className="flex h-full flex-col justify-between p-6 text-cream">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-pink" />
                        <span className="text-xs uppercase tracking-[0.2em] text-cream/70">
                          {currentProject.role}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-display text-3xl font-semibold text-cream leading-tight">
                          {currentProject.title}
                        </h4>
                        <p className="mt-1 text-xs text-cream/70">
                          {currentProject.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights checklist on paper */}
                  <div className="mt-6 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-500">
                      Key Highlights:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="rounded-md border border-stone-300 bg-white px-2.5 py-1 text-[10px] font-medium text-stone-700 shadow-xs"
                        >
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-4 text-[10px] font-medium uppercase tracking-[0.25em] text-stone-500">
                  <span>{currentProject.role}</span>
                  <span>PAGE {currentProject.index}</span>
                </div>
              </div>

              {/* CENTER METALLIC RING BINDER SPINE (Matching Image 1) */}
              <div
                className="relative z-30 flex w-10 sm:w-14 shrink-0 flex-col items-center justify-between py-6"
                style={{
                  background:
                    "linear-gradient(90deg, #d6d3d1 0%, #f5f5f4 30%, #e7e5e4 50%, #d6d3d1 70%, #a8a29e 100%)",
                  boxShadow: "inset 0 0 10px rgba(0,0,0,0.25)",
                }}
              >
                {/* Metallic spine center bar line */}
                <div aria-hidden className="absolute inset-y-0 w-1 bg-stone-400 shadow-inner" />

                {/* 6 Dual Metal Ring Binder Clips (Matching Image 1) */}
                {[...Array(6)].map((_, ringIndex) => (
                  <div key={ringIndex} className="relative flex items-center justify-center w-full my-2">
                    {/* Left Hole punch on paper */}
                    <div className="absolute -left-2.5 h-3.5 w-3.5 rounded-full bg-stone-800 shadow-inner" />
                    {/* Right Hole punch on paper */}
                    <div className="absolute -right-2.5 h-3.5 w-3.5 rounded-full bg-stone-800 shadow-inner" />

                    {/* Outer Chrome Ring Loop */}
                    <div
                      className="relative h-6 w-14 rounded-full border-4 border-stone-300 shadow-lg"
                      style={{
                        background:
                          "linear-gradient(180deg, #ffffff 0%, #d6d3d1 40%, #78716c 100%)",
                        boxShadow:
                          "0 4px 6px rgba(0,0,0,0.3), inset 0 2px 2px rgba(255,255,255,0.8)",
                      }}
                    >
                      {/* Ring shine accent */}
                      <div className="absolute top-1 left-2 h-1 w-8 rounded-full bg-white/80" />
                    </div>
                  </div>
                ))}
              </div>

              {/* RIGHT PAGE */}
              <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-10 text-stone-900">
                {/* Paper page shadow gradient near center ring binder */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-12"
                  style={{
                    background:
                      "linear-gradient(-90deg, transparent, rgba(0,0,0,0.06))",
                  }}
                />

                <div>
                  <div className="flex items-baseline justify-between border-b border-stone-200 pb-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-rose-900">
                      PROJECT {currentProject.index} OF 0{total}
                    </p>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-400">
                      YEAR {currentProject.year}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-4xl sm:text-5xl font-bold leading-[0.95] text-stone-950">
                    {currentProject.title}
                  </h3>
                  <p className="mt-2 text-sm italic font-medium text-rose-800">
                    {currentProject.subtitle}
                  </p>

                  <div className="mt-5 space-y-3 text-xs sm:text-sm leading-relaxed text-stone-700 whitespace-pre-line">
                    {currentProject.description}
                  </div>

                  {/* Tech stack badges on notebook paper */}
                  <div className="mt-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-500 mb-2">
                      Technologies Used:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Page footer & Action button */}
                <div className="mt-8 flex items-end justify-between border-t border-stone-200 pt-4">
                  <a
                    href={currentProject.link}
                    className="group inline-flex items-center gap-2 rounded-full bg-rose-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-md transition-all hover:bg-rose-800 hover:shadow-lg"
                  >
                    View Project
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-400">
                    PAGE {activePageIndex + 1} / {total}
                  </span>
                </div>
              </div>

              {/* RIGHT EDGE INDEX BINDER TABS (Matching Image 1 right margin colored tabs) */}
              <div className="absolute -right-6 top-10 flex flex-col justify-start gap-3 z-40">
                {PROJECTS.map((proj, idx) => {
                  const isActive = idx === activePageIndex;
                  return (
                    <button
                      key={proj.index}
                      onClick={() => setActivePageIndex(idx)}
                      title={proj.title}
                      className={`group relative flex h-14 w-9 cursor-pointer items-center justify-center rounded-r-xl shadow-md transition-all duration-300 font-bold text-[11px] select-none ${
                        isActive
                          ? "w-11 translate-x-1 shadow-lg ring-2 ring-white z-10"
                          : "hover:w-10 hover:translate-x-0.5 opacity-90 hover:opacity-100"
                      }`}
                      style={{
                        backgroundColor: proj.tabColor,
                        color: "#fff",
                      }}
                    >
                      <span className="rotate-90 whitespace-nowrap text-[10px] font-bold tracking-widest uppercase">
                        {proj.index}
                      </span>
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Bottom Navigation Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={prev}
              disabled={activePageIndex === 0}
              className="flex items-center gap-2 rounded-full border border-cream/20 bg-ink-deep/60 px-6 py-3 text-xs uppercase tracking-[0.3em] text-cream transition-all hover:border-pink hover:text-pink disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" /> Prev Page
            </button>

            <div className="flex items-center gap-2">
              {PROJECTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePageIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activePageIndex
                      ? "w-8 bg-pink shadow-[0_0_10px_rgba(244,114,182,0.8)]"
                      : "w-2.5 bg-cream/30 hover:bg-cream/60"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              disabled={activePageIndex === total - 1}
              className="flex items-center gap-2 rounded-full border border-cream/20 bg-ink-deep/60 px-6 py-3 text-xs uppercase tracking-[0.3em] text-cream transition-all hover:border-pink hover:text-pink disabled:opacity-30"
            >
              Next Page <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
