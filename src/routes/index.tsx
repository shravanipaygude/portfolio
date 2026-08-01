import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import portrait from "@/assets/portrait.png";
import { CurvedCardCarousel } from "@/components/CurvedCardCarousel";
import { SpiralHackathonBook } from "@/components/SpiralHackathonBook";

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

function Index() {
  return (
    <main className="bg-ink text-cream overflow-x-clip">
      <HeroSplit />
      <CurvedCardCarousel />
      <SkillsSection />
      <SpiralHackathonBook />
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

  // Scroll choreography (progress: 0 -> 1):
  //  0.00 – 0.20  →  slice opens (split: 0 -> 1) & portrait/name reveal (reveal: 0 -> 1)
  //  0.20 – 0.85  →  HOLD / PINNED phase (user sees picture, name, details clearly)
  //  0.85 – 1.00  →  gentle transition into Skills section
  const split = Math.min(progress / 0.18, 1);
  const reveal = Math.min(Math.max((progress - 0.01) / 0.17, 0), 1);
  const holdOpacity = progress > 0.85 ? Math.max(1 - (progress - 0.85) / 0.15, 0) : 1;
  const translate = split * 85; // vh displacement to move split text completely out

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "260vh" }}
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

        {/* Scroll hints */}
        <div
          className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-cream/50 transition-opacity duration-300 pointer-events-none"
          style={{ opacity: (1 - split) * holdOpacity }}
        >
          scroll to open ↓
        </div>
        <div
          className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-pink/80 transition-opacity duration-300 pointer-events-none"
          style={{ opacity: split >= 1 && progress < 0.82 ? holdOpacity : 0 }}
        >
          scroll down to explore ↓
        </div>

        {/* MY PORTFOLIO — clipped halves */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: split >= 1 ? Math.max(0, 1 - (progress - 0.18) * 5) : 1 }}
        >
          <div className="relative h-[28vw] w-full max-w-[95vw] sm:h-[22vw]">
            {/* Top half */}
            <div
              className="absolute inset-0 flex items-center justify-center select-none"
              style={{
                clipPath: "inset(0 0 50% 0)",
                transform: `translateY(-${translate}vh)`,
                willChange: "transform",
              }}
            >
              <h1 className="font-display text-cream text-[18vw] leading-none tracking-tight sm:text-[14vw]">
                MY&nbsp;PORTFOLIO
              </h1>
            </div>
            {/* Bottom half */}
            <div
              className="absolute inset-0 flex items-center justify-center select-none"
              style={{
                clipPath: "inset(50% 0 0 0)",
                transform: `translateY(${translate}vh)`,
                willChange: "transform",
              }}
            >
              <h1 className="font-display text-cream text-[18vw] leading-none tracking-tight sm:text-[14vw]">
                MY&nbsp;PORTFOLIO
              </h1>
            </div>
          </div>
        </div>

        {/* Revealed content container */}
        <div
          className="absolute inset-0 transition-opacity duration-150"
          style={{ opacity: holdOpacity }}
        >
          {/* 1. Giant SHRAVANI text in background (z-[1]) */}
          <div
            className="absolute top-[8vh] sm:top-[6vh] inset-x-0 z-[1] flex justify-center pointer-events-none select-none overflow-hidden"
            style={{
              opacity: reveal,
              transform: `translateY(${(1 - reveal) * -25}px)`,
            }}
          >
            <h1 className="font-condensed text-[25vw] leading-none tracking-[0.02em] font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-burgundy via-rose/60 to-transparent opacity-85 drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              SHRAVANI
            </h1>
          </div>

          {/* 2. Centered Portrait image (z-[2]) */}
          <div
            className="absolute inset-0 z-[2] flex items-end justify-center pointer-events-none"
            style={{
              opacity: reveal,
              transform: `translateY(${(1 - reveal) * 35}px)`,
            }}
          >
            <img
              src={portrait}
              alt="Shravani Paygude portrait"
              className="h-[80vh] sm:h-[86vh] max-h-[820px] w-auto object-contain drop-shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
            />
          </div>

          {/* 3. Left overlay block (Hello, Name, Bio) (z-30) */}
          <div
            className="absolute left-6 sm:left-12 top-[22vh] sm:top-[25vh] z-30 max-w-[280px] sm:max-w-xs text-left pointer-events-auto"
            style={{
              opacity: reveal,
              transform: `translateX(${(1 - reveal) * -20}px)`,
            }}
          >
            <div className="font-script text-rose text-3xl sm:text-4xl mb-[-0.1em] opacity-95">
              Hello, I&apos;m
            </div>
            <div className="font-condensed text-cream text-[11vw] sm:text-[5.5vw] font-bold leading-[0.88] tracking-tight drop-shadow-md select-none">
              <div>SHRAVANI</div>
              <div>PAYGUDE</div>
            </div>
            <div className="text-pink font-bold text-[11px] sm:text-xs tracking-[0.22em] uppercase mt-3 mb-2.5">
              Web Designer &amp; UI/UX Creator
            </div>
            <p className="text-cream/80 text-xs sm:text-[13px] font-light leading-relaxed drop-shadow">
              I design and build stylish, user-focused web experiences that combine creativity with strategy. Passionate about clean design, smooth interactions, and details that make a difference.
            </p>
          </div>

          {/* 4. Right overlay block (Idea badge + Stats vertical stack) (z-30) */}
          <div
            className="absolute right-6 sm:right-12 top-[22vh] sm:top-[25vh] z-30 flex flex-col items-end text-right pointer-events-auto"
            style={{
              opacity: reveal,
              transform: `translateX(${(1 - reveal) * 20}px)`,
            }}
          >
            {/* Floating idea badge */}
            <div className="hidden sm:flex items-center gap-3 bg-ink-deep/80 backdrop-blur-md border border-rose/30 px-4 py-2.5 rounded-full mb-8 shadow-xl max-w-[230px] text-left">
              <div className="w-7 h-7 rounded-full border border-pink/50 flex items-center justify-center text-pink text-xs font-bold bg-burgundy/60 shrink-0">
                ✦
              </div>
              <span className="text-[11px] text-cream/90 font-light leading-snug">
                Turning ideas into powerful digital experiences.
              </span>
            </div>

            {/* Stats list */}
            <div className="flex flex-col gap-3 min-w-[140px] sm:min-w-[170px]">
              <div className="border-t border-cream/20 pt-2.5 pb-1">
                <div className="font-condensed text-3xl sm:text-4xl font-bold text-pink leading-none">
                  3+
                </div>
                <div className="text-[9px] sm:text-[10px] tracking-[0.2em] text-cream/70 uppercase mt-0.5 font-medium">
                  Years Experience
                </div>
              </div>
              <div className="border-t border-cream/20 pt-2.5 pb-1">
                <div className="font-condensed text-3xl sm:text-4xl font-bold text-pink leading-none">
                  40+
                </div>
                <div className="text-[9px] sm:text-[10px] tracking-[0.2em] text-cream/70 uppercase mt-0.5 font-medium">
                  Projects Completed
                </div>
              </div>
              <div className="border-t border-cream/20 pt-2.5 pb-1">
                <div className="font-condensed text-3xl sm:text-4xl font-bold text-pink leading-none">
                  20+
                </div>
                <div className="text-[9px] sm:text-[10px] tracking-[0.2em] text-cream/70 uppercase mt-0.5 font-medium">
                  Happy Clients
                </div>
              </div>
            </div>
          </div>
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
