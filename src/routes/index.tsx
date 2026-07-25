import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import portrait from "@/assets/portrait.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shravani Paygude — Portfolio" },
      {
        name: "description",
        content:
          "Editorial portfolio of Shravani Paygude — designer & developer crafting interactive digital experiences.",
      },
      { property: "og:title", content: "Shravani Paygude — Portfolio" },
      {
        property: "og:description",
        content: "Editorial portfolio of Shravani Paygude — designer & developer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SKILLS: { label: string; tone: "burgundy" | "rose" | "pink" | "cream" }[] = [
  { label: "Frontend Development", tone: "burgundy" },
  { label: "Figma", tone: "rose" },
  { label: "UI/UX Design", tone: "pink" },
  { label: "AI", tone: "cream" },
  { label: "Tailwind CSS", tone: "rose" },
  { label: "Framer Motion", tone: "burgundy" },
  { label: "Machine Learning", tone: "pink" },
  { label: "Art Direction", tone: "cream" },
  { label: "Webflow", tone: "rose" },
  { label: "Three.js", tone: "burgundy" },
  { label: "   ", tone: "pink" },
  { label: "Editorial Layout", tone: "cream" },
];

const toneClass: Record<string, string> = {
  burgundy: "bg-burgundy text-cream border-burgundy/60",
  rose: "bg-rose text-cream border-rose/60",
  pink: "bg-pink text-ink border-pink/60",
  cream: "bg-cream text-ink border-cream/60",
};

type Project = {
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  description: string;
  tech: string[];
  link: string;
  accent: string; // css color for page tint
};

const PROJECTS: Project[] = [

  {
    index: "01",
    title: "PRAMĀN",
    subtitle: "Centralised Digital Platform for Comprehensive Student Activity Record in HEIs",
    year: "2025",
    role: "Smart India Hackathon 25'",
    description:
      "PRAMĀN is a centralized platform designed to modernize how academic institutions manage student achievements by replacing manual paperwork with a streamlined verification workflow.\n\n[ Student Submits Certificate ] ➔ [ Admin Reviews & Authenticates ] ➔ [ Verified Profile & Instant Audit Reports Generated ]\n\nThis automates institutional compliance while providing students with employer-ready credentials.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "AWS S3", "Postman"],
    link: "#",
    accent: "var(--burgundy)",
  },
  {
    index: "02",
    title: "Kintsugi Journal",
    subtitle: "A mindful reading & writing companion",
    year: "2024",
    role: "Product Design",
    description:
      "An app that treats broken drafts as beautiful. Golden seam typography, gentle streaks, and a library that reads like a museum vitrine.",
    tech: ["React Native", "Expo", "Reanimated"],
    link: "#",
    accent: "var(--rose)",
  },
  {
    index: "03",
    title: "Aperture Atlas",
    subtitle: "Interactive photography archive",
    year: "2024",
    role: "Creative Development",
    description:
      "A cartography of light — an infinite scroll archive stitched from analog scans, with WebGL grain and dynamic contact-sheets.",
    tech: ["Three.js", "WebGL", "Astro"],
    link: "#",
    accent: "var(--pink)",
  },
  {
    index: "04",
    title: "Verse & Vellum",
    subtitle: "Poetry publishing platform",
    year: "2023",
    role: "Full-stack Design",
    description:
      "A quiet home for contemporary poets. Serif-first typography, generous margins, and a submission workflow that respects the writer's craft.",
    tech: ["Remix", "Postgres", "Prisma"],
    link: "#",
    accent: "var(--cream-soft)",
  },
];

function Index() {
  return (
    <main className="bg-ink text-cream overflow-x-hidden">
      <HeroSplit />
      <SkillsSection />
      <ProjectsFlipbook />
      <Footer />
    </main>
  );
}

/* ----------------------------- HERO ----------------------------- */

function HeroSplit() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0 -> 1 split amount

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll choreography:
  //  0.00 – 0.45  →  slice opens (split)
  //  0.30 – 0.65  →  portrait + name reveal
  //  0.65 – 0.85  →  HOLD (nothing changes, user sees the portrait)
  //  0.85 – 1.00  →  natural exit as next section arrives
  const split = Math.min(progress / 0.45, 1);
  const reveal = Math.min(Math.max((progress - 0.3) / 0.35, 0), 1);
  const translate = split * 60; // vh

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "320vh" }}
      aria-label="Hero"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink-deep">
        {/* Grain / vignette */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 50%, transparent 50%, rgba(0,0,0,0.75) 100%)",
          }}
        />

        {/* Top nav */}
        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-6 sm:px-10">
          <span className="font-display text-xl tracking-tight text-cream">sp.</span>
          <nav className="hidden gap-8 text-xs uppercase tracking-[0.25em] text-cream/70 sm:flex">
            <a href="#skills" className="hover:text-pink transition-colors">Skills</a>
            <a href="#work" className="hover:text-pink transition-colors">Work</a>
            <a href="#contact" className="hover:text-pink transition-colors">Contact</a>
          </nav>
          <span className="text-xs uppercase tracking-[0.25em] text-cream/50">
            Portfolio ’26
          </span>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-cream/50 transition-opacity duration-500"
          style={{ opacity: 1 - split }}
        >
          scroll to open ↓
        </div>

        {/* MY PORTFOLIO — clipped halves */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="relative h-[28vw] w-full max-w-[95vw] sm:h-[22vw]">
            {/* Top half */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                clipPath: "inset(0 0 50% 0)",
                transform: `translateY(-${translate}vh)`,
                transition: "transform 80ms linear",
                willChange: "transform",
              }}
            >
              <h1 className="font-display text-cream text-[18vw] leading-none tracking-tight sm:text-[14vw]">
                MY&nbsp;PORTFOLIO
              </h1>
            </div>
            {/* Bottom half */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                clipPath: "inset(50% 0 0 0)",
                transform: `translateY(${translate}vh)`,
                transition: "transform 80ms linear",
                willChange: "transform",
              }}
            >
              <h1 className="font-display text-cream text-[18vw] leading-none tracking-tight sm:text-[14vw]">
                MY&nbsp;PORTFOLIO
              </h1>
            </div>
            {/* Slice line */}
            <div
              aria-hidden
              className="absolute left-0 right-0 top-1/2 h-px bg-rose/60"
              style={{ opacity: split * 0.9 }}
            />
          </div>
        </div>

        {/* Revealed name behind portrait (z-1) */}
        <div
          className="absolute inset-0 z-[1] flex items-center justify-center"
          style={{ opacity: reveal }}
        >
          <div className="flex flex-col items-center leading-[0.82]">
            <span className="font-display text-cream text-[22vw] tracking-tight sm:text-[17vw]">
              SHRAVANI
            </span>
            <span className="font-display text-cream text-[22vw] tracking-tight sm:text-[17vw]">
              PAYGUDE
            </span>
          </div>
        </div>

        {/* Portrait on top (z-2) */}
        <div
          className="absolute inset-0 z-[2] flex items-end justify-center"
          style={{
            opacity: reveal,
            transform: `translateY(${(1 - reveal) * 40}px)`,
            transition: "transform 120ms linear",
          }}
        >
          <img
            src={portrait}
            alt="Shravani Paygude portrait"
            width={1024}
            height={1536}
            className="pointer-events-none h-[92vh] w-auto object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
          />
        </div>

        {/* Side meta */}
        <div
          className="absolute bottom-8 right-6 z-30 max-w-[220px] text-right text-[11px] uppercase tracking-[0.28em] text-cream/60 sm:right-10"
          style={{ opacity: reveal }}
        >
          Designer &amp; <br /> Creative developer <br /> Pune · IN
        </div>
        <div
          className="absolute bottom-8 left-6 z-30 text-[11px] uppercase tracking-[0.28em] text-cream/60 sm:left-10"
          style={{ opacity: reveal }}
        >
          Est. <span className="text-pink">2020</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- SKILLS ---------------------------- */

function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-ink-deep px-6 py-28 sm:px-12 sm:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-rose">
              — 01 / Skills
            </p>
            <h2 className="font-display text-cream text-5xl leading-[0.95] sm:text-7xl">
              A discipline of <em className="text-pink">craft</em>, <br />
              a taste for <em className="text-rose">contrast</em>.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-cream/70">
            I work at the seam between design and code — building brand systems,
            interactive prototypes and production interfaces that feel
            considered end to end.
          </p>
        </div>

        {/* Skill pills — straight, with glow on hover */}
        <div className="flex flex-wrap gap-3">
          {SKILLS.map((s) => (
            <span
              key={s.label}
              className={`skill-pill inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium backdrop-blur-md ${toneClass[s.tone]}`}
              data-tone={s.tone}
            >
              {s.label}
            </span>
          ))}
        </div>

        {/* Glass cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            {
              k: "CSI-VESIT : ",
              v: "PR-HEAD",
              tint: "from-burgundy/40 to-transparent",
            },
            {
              k: "CSI-VESIT : ",
              v: "Jr.Public Relation Officer",
              tint: "from-rose/40 to-transparent",
            },
            {
              k: "NSS : ",
              v: "Graphic Officer",
              tint: "from-pink/40 to-transparent",
            },
          ].map((c) => (
            <div
              key={c.k}
              className={`group relative overflow-hidden rounded-2xl border border-cream/10 bg-gradient-to-br ${c.tint} p-8 backdrop-blur-xl transition-colors hover:border-pink/40`}
            >
              <div className="absolute inset-0 bg-cream/[0.02]" />
              <div className="relative">
                <p className="text-[10px] uppercase tracking-[0.4em] text-cream/50">
                  Practice
                </p>
                <h3 className="font-display mt-3 text-3xl text-cream">{c.k}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/70">
                  {c.v}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- FLIPBOOK --------------------------- */

function ProjectsFlipbook() {
  // Each "flip" corresponds to a project; page 0 is cover.
  const [page, setPage] = useState(0);
  const total = PROJECTS.length;

  const next = () => setPage((p) => Math.min(p + 1, total));
  const prev = () => setPage((p) => Math.max(p - 1, 0));

  // Swipe handling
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
  });

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-ink px-4 py-28 sm:px-10 sm:py-40"
    >
      {/* backdrop texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 40% at 50% 20%, rgba(155,45,60,0.25), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-rose">
              — 02 / Selected Work
            </p>
            <h2 className="font-display text-cream text-5xl leading-[0.95] sm:text-7xl">
              Turn the <em className="text-pink">page</em>.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-cream/70">
            A hand-bound archive of recent projects. Click a corner, use the
            arrows, or swipe — every spread opens a new world.
          </p>
        </div>

        <div
          className="relative mx-auto"
          style={{ perspective: "2400px" }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Book */}
          <div className="relative mx-auto aspect-[16/10] w-full max-w-5xl">
            {/* Book base (right static page under stack) */}
            <div className="absolute inset-0 grid grid-cols-2 overflow-hidden rounded-r-2xl rounded-l-2xl bg-cream text-ink shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
              {/* Left static base — last flipped project shown */}
              <BookPageLeft project={PROJECTS[Math.max(0, page - 1)] ?? PROJECTS[0]} />
              {/* Right static base — current project */}
              <BookPageRight
                project={PROJECTS[Math.min(page, total - 1)]}
                pageNum={Math.min(page, total - 1) + 1}
                total={total}
              />
            </div>

            {/* Flipping pages stacked at right */}
            {PROJECTS.map((proj, i) => {
              const flipped = i < page;
              return (
                <div
                  key={i}
                  className="absolute inset-y-0 left-1/2 right-0"
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "left center",
                    transform: flipped ? "rotateY(-180deg)" : "rotateY(0deg)",
                    transition:
                      "transform 900ms cubic-bezier(0.65, 0.05, 0.36, 1)",
                    zIndex: flipped ? i : total - i,
                  }}
                >
                  {/* Front (right side, before flip) */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-2xl bg-cream text-ink"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <BookPageRight
                      project={proj}
                      pageNum={i + 1}
                      total={total}
                    />
                  </div>
                  {/* Back (becomes left side after flip) */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-2xl bg-cream-soft text-ink"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <BookPageLeft project={proj} />
                  </div>
                </div>
              );
            })}

            {/* Spine shadow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-1/2 z-[999] w-6 -translate-x-1/2"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 40%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35))",
              }}
            />
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={prev}
              disabled={page === 0}
              className="rounded-full border border-cream/20 px-6 py-3 text-xs uppercase tracking-[0.3em] text-cream transition-colors hover:border-pink hover:text-pink disabled:opacity-30"
            >
              ← Prev
            </button>
            <span className="font-display text-cream text-2xl">
              {String(Math.min(page + 1, total)).padStart(2, "0")}
              <span className="text-cream/40"> / {String(total).padStart(2, "0")}</span>
            </span>
            <button
              onClick={next}
              disabled={page >= total}
              className="rounded-full border border-cream/20 px-6 py-3 text-xs uppercase tracking-[0.3em] text-cream transition-colors hover:border-pink hover:text-pink disabled:opacity-30"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookPageLeft({ project }: { project: Project }) {
  return (
    <div className="relative h-full w-full p-8 sm:p-12">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.08), transparent 20%)",
        }}
      />
      <div className="relative flex h-full flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-burgundy">
            Case — {project.index}
          </p>
          <div
            className="mt-6 aspect-[4/3] w-full rounded-md"
            style={{
              background: `linear-gradient(135deg, ${project.accent}, oklch(0.14 0.01 40))`,
            }}
          >
            <div className="flex h-full items-end p-4">
              <span className="font-display text-cream text-2xl leading-none">
                {project.title}
              </span>
            </div>
          </div>
        </div>
        <div className="text-[10px] uppercase tracking-[0.35em] text-ink/50">
          {project.year} · {project.role}
        </div>
      </div>
    </div>
  );
}

function BookPageRight({
  project,
  pageNum,
  total,
}: {
  project: Project;
  pageNum: number;
  total: number;
}) {
  return (
    <div className="relative h-full w-full p-8 sm:p-12">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(-90deg, rgba(0,0,0,0.08), transparent 20%)",
        }}
      />
      <div className="relative flex h-full flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between">
            <p className="text-[10px] uppercase tracking-[0.4em] text-burgundy">
              {project.index} — {project.role}
            </p>
            <span className="text-[10px] uppercase tracking-[0.35em] text-ink/40">
              {project.year}
            </span>
          </div>
          <h3 className="font-display mt-6 text-4xl leading-[0.95] text-ink sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-md text-sm italic text-burgundy">
            {project.subtitle}
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/75">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-ink/20 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-ink/70"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-end justify-between">
          <a
            href={project.link}
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-burgundy"
          >
            View live
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <span className="text-[10px] uppercase tracking-[0.35em] text-ink/40">
            {String(pageNum).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- FOOTER ---------------------------- */

function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-cream/10 bg-ink-deep px-6 py-24 sm:px-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-rose">
            — Let’s build
          </p>
          <h2 className="font-display mt-4 text-cream text-6xl leading-[0.9] sm:text-8xl">
            Say <em className="text-pink">hello</em>.
          </h2>
          <a
            href="mailto:hello@shravani.design"
            className="mt-8 inline-block border-b border-cream/40 pb-1 text-sm uppercase tracking-[0.3em] text-cream hover:border-pink hover:text-pink"
          >
            shravani.n.paygude@gmail.com
          </a>
        </div>
        <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.3em] text-cream/60">
          <a href="#" className="hover:text-pink">Instagram</a>
          <a href="https://www.linkedin.com/in/shravanipaygude" className="hover:text-pink">LinkedIn</a>
          <a href="#" className="hover:text-pink">Read.cv</a>
          <a href="#" className="hover:text-pink">Are.na</a>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-6xl text-[10px] uppercase tracking-[0.4em] text-cream/30">
        © {new Date().getFullYear()} Shravani Paygude — All rights reserved
      </p>
    </footer>
  );
}
