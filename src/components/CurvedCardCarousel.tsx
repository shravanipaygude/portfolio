import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, X, ExternalLink, Sparkles, Award, Palette, Code, Cpu, Feather } from "lucide-react";

export type CardItem = {
  id: string;
  tag: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  longDescription: string;
  icon: any;
  accent: string;
  glow: string;
  highlights: string[];
  stats?: { label: string; value: string }[];
  image: string;
};

const CARDS: CardItem[] = [
  {
    id: "sih25",
    tag: "Smart India Hackathon '25",
    title: "PRAMĀN Platform",
    category: "Full-Stack & Web Architecture",
    subtitle: "Centralized Student Activity Verification for HEIs",
    description: "Automated verification workflow replacing manual paperwork with instantly auditable digital credentials.",
    longDescription:
      "PRAMĀN was engineered for Smart India Hackathon '25 to solve the massive administrative bottleneck in Indian Higher Education Institutions. It unifies student achievement submission, multi-tier admin authentication, and automated compliance reporting into a seamless, high-trust digital ecosystem.",
    icon: Award,
    accent: "from-amber-600/30 via-rose-900/40 to-burgundy",
    glow: "rgba(244, 114, 182, 0.4)",
    highlights: ["Centralized Verification", "Node.js & MongoDB", "AWS S3 Integration", "Automated Audit Reports"],
    stats: [
      { label: "Efficiency Boost", value: "85%" },
      { label: "Hackathon", value: "SIH '25" },
    ],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "csi-pr",
    tag: "Leadership & PR",
    title: "CSI-VESIT PR Head",
    category: "Public Relations & Event Strategy",
    subtitle: "Directing outreach & brand presence for 1000+ member community",
    description: "Spearheaded public relations, strategic communications, and promotional campaigns for tech symposiums.",
    longDescription:
      "As Public Relations Head at CSI-VESIT, I led marketing strategy, corporate communications, and audience engagement for regional hackathons and tech flagship events. Increased event participation by 40% through targeted digital branding and press relations.",
    icon: Sparkles,
    accent: "from-rose-800/40 via-pink-900/40 to-ink",
    glow: "rgba(225, 29, 72, 0.4)",
    highlights: ["PR Strategy & Campaigns", "Team Leadership", "Cross-Functional Collaboration", "Event Branding"],
    stats: [
      { label: "Reach", value: "5,000+" },
      { label: "Role", value: "PR Head" },
    ],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "nss-graphics",
    tag: "Visual Design",
    title: "NSS Graphic Officer",
    category: "Art Direction & Creative Media",
    subtitle: "Crafting visual identities for social initiatives & community drives",
    description: "Designed compelling visual campaigns, posters, and digital assets for social impact programs.",
    longDescription:
      "Serving as Graphic Officer for the National Service Scheme (NSS), I designed comprehensive visual identities for awareness drives, blood donation camps, and educational initiatives. Focused on empathetic, accessible design that drives real-world action.",
    icon: Palette,
    accent: "from-pink-800/40 via-purple-900/40 to-ink-deep",
    glow: "rgba(236, 72, 153, 0.4)",
    highlights: ["Campaign Design", "Typography & Editorial", "Social Impact Branding", "Digital Illustration"],
    stats: [
      { label: "Campaigns", value: "25+" },
      { label: "Role", value: "Graphic Officer" },
    ],
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ui-ux",
    tag: "Interactive Design",
    title: "UI/UX & Web Craft",
    category: "Interface Engineering",
    subtitle: "High-contrast editorial designs & micro-interactions",
    description: "Building responsive, glassmorphic, and dynamic user interfaces focused on typography and spatial harmony.",
    longDescription:
      "Crafting digital experiences where aesthetic rigor meets frontend performance. Specializing in Tailwind CSS, custom design systems, fluid motion, and accessible component architectures.",
    icon: Code,
    accent: "from-rose-900/40 via-red-950/40 to-ink",
    glow: "rgba(251, 113, 133, 0.4)",
    highlights: ["Design Systems", "Figma Prototyping", "Micro-Animations", "Tailwind & React"],
    stats: [
      { label: "Satisfaction", value: "100%" },
      { label: "Focus", value: "Craft & Detail" },
    ],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ai-ml",
    tag: "Intelligent Systems",
    title: "AI & Machine Learning",
    category: "Data Science & Automation",
    subtitle: "Exploring predictive models & intelligent interface experiences",
    description: "Integrating intelligent insights, natural language processing, and ML algorithms into web applications.",
    longDescription:
      "Bridging machine learning models with intuitive web interfaces. Implementing smart data analysis pipelines, neural network classifiers, and AI-assisted workflows for real-world user problems.",
    icon: Cpu,
    accent: "from-burgundy/50 via-rose-950/40 to-ink-deep",
    glow: "rgba(190, 24, 93, 0.4)",
    highlights: ["Python & PyTorch", "Predictive Analytics", "NLP & Vision", "API Integration"],
    stats: [
      { label: "Models", value: "12+" },
      { label: "Domain", value: "AI / ML" },
    ],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "editorial",
    tag: "Brand Systems",
    title: "Editorial Storytelling",
    category: "Brand Systems & Layout",
    subtitle: "Merging classic print aesthetics with modern interactive web",
    description: "Designing layout-first web experiences with bespoke typography and subtle motion graphics.",
    longDescription:
      "Drawing inspiration from editorial print publication, high-fashion typography, and architectural grids to build websites that feel timeless, tactile, and distinctly memorable.",
    icon: Feather,
    accent: "from-pink-950/50 via-burgundy/40 to-ink",
    glow: "rgba(244, 114, 182, 0.4)",
    highlights: ["Editorial Layouts", "Grid Systems", "Motion Storytelling", "Custom Styling"],
    stats: [
      { label: "Aesthetic", value: "Editorial" },
      { label: "Type", value: "Serif & Sans" },
    ],
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
  },
];

export function CurvedCardCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<CardItem | null>(null);
  const total = CARDS.length;
  const isDragging = useRef(false);
  const startX = useRef(0);

  const prev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  };

  const next = () => {
    setActiveIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const diff = e.clientX - startX.current;
    if (diff < -50) next();
    else if (diff > 50) prev();
    isDragging.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - startX.current;
    if (diff < -40) next();
    else if (diff > 40) prev();
  };

  const handleCardClick = (card: CardItem, index: number) => {
    if (index === activeIndex) {
      setSelectedCard(card);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="relative overflow-hidden bg-ink-deep py-20 sm:py-28">
      {/* Background radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(80% 50% at 50% 50%, rgba(225, 29, 72, 0.18), transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-rose">
            — Interactive Showcase
          </p>
          <h2 className="font-display mt-3 text- cream text-4xl leading-tight sm:text-6xl text-cream">
            Explore My <em className="font-classy text-pink italic">Journey</em> &amp;{" "}
            <em className="font-classy text-rose italic">Highlights</em>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-xs tracking-wider uppercase text-cream/60 sm:text-sm">
            Click any card to inspect • Click sides or arrows to rotate
          </p>
        </div>

        {/* 3D Curved Ribbon Carousel Track */}
        <div
          className="relative mx-auto flex h-[460px] w-full items-center justify-center select-none"
          style={{ perspective: "1200px" }}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Subtle curved top & bottom arc lines simulating the ribbon look from image 2 */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-4 top-4 h-12 rounded-[50%] border-t border-rose/20 opacity-40"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-4 bottom-14 h-12 rounded-[50%] border-b border-rose/20 opacity-40"
          />

          {/* Cards container */}
          <div className="relative flex h-full w-full max-w-5xl items-center justify-center">
            {CARDS.map((card, i) => {
              // Calculate offset relative to active card
              const offset = i - activeIndex;
              const absOffset = Math.abs(offset);

              // 3D Curve Math (concave cylindrical arc like 2nd image)
              const rotateY = offset * -14; // degree rotation along Y
              const translateX = offset * 260; // horizontal separation
              const translateZ = -absOffset * 90; // depth arc (curves backwards)
              const scale = 1 - absOffset * 0.12; // size scaling
              const opacity = absOffset > 3 ? 0 : 1 - absOffset * 0.25;

              const isActive = i === activeIndex;

              return (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card, i)}
                  className="group absolute cursor-pointer transition-all duration-700 ease-out"
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    zIndex: total - absOffset,
                    opacity: opacity,
                    willChange: "transform, opacity",
                    pointerEvents: opacity === 0 ? "none" : "auto",
                  }}
                >
                  {/* Card Container with curved image perspective */}
                  <div
                    className={`relative h-[380px] w-[270px] overflow-hidden rounded-2xl border bg-gradient-to-b ${card.accent} p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 group-hover:-translate-y-4 group-hover:scale-105 ${
                      isActive
                        ? "border-pink/70 shadow-[0_20px_50px_rgba(244,114,182,0.3)] ring-2 ring-pink/40"
                        : "border-cream/15 hover:border-rose/50"
                    }`}
                  >
                    {/* Top image preview */}
                    <div className="relative mb-4 h-[160px] w-full overflow-hidden rounded-xl bg-ink/50">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 rounded-full border border-cream/20 bg-ink/80 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-cream/90 backdrop-blur-md">
                        {card.tag}
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-pink/20 p-2 text-pink backdrop-blur-md">
                        <card.icon className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="flex h-[170px] flex-col justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-rose/90 font-medium">
                          {card.category}
                        </p>
                        <h3 className="font-display mt-1 text-2xl font-semibold leading-tight text-cream group-hover:text-pink transition-colors">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-cream/70 line-clamp-2">
                          {card.subtitle}
                        </p>
                      </div>

                      {/* Bottom action indicator */}
                      <div className="mt-3 flex items-center justify-between border-t border-cream/10 pt-3">
                        <span className="text-[10px] uppercase tracking-[0.25em] text-cream/50 group-hover:text-cream">
                          {isActive ? "Click to open ↗" : "View detail"}
                        </span>
                        <span className="text-pink transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Navigation Buttons (Matching 2nd image rounded arrows) */}
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            onClick={prev}
            aria-label="Previous card"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-cream transition-all duration-300 hover:border-pink hover:bg-pink/10 hover:text-pink hover:scale-110 active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5 px-3">
            {CARDS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 bg-pink shadow-[0_0_12px_rgba(244,114,182,0.8)]"
                    : "w-2 bg-cream/20 hover:bg-cream/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next card"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-cream transition-all duration-300 hover:border-pink hover:bg-pink/10 hover:text-pink hover:scale-110 active:scale-95"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Expanded Modal Overlay when card clicked */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop blur */}
          <div
            className="absolute inset-0 bg-ink-deep/80 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setSelectedCard(null)}
          />

          {/* Modal Content */}
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-cream/20 bg-ink p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => setSelectedCard(null)}
              className="absolute top-5 right-5 rounded-full border border-cream/20 p-2 text-cream/70 hover:border-pink hover:text-pink"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-2xl md:h-64 md:w-56">
                <img
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                <div className="absolute top-3 left-3 rounded-full bg-burgundy/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-cream">
                  {selectedCard.tag}
                </div>
              </div>

              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.3em] text-rose font-medium">
                  {selectedCard.category}
                </p>
                <h3 className="font-display mt-1 text-3xl font-semibold text-cream">
                  {selectedCard.title}
                </h3>
                <p className="mt-2 text-sm italic text-pink/90">
                  {selectedCard.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">
                  {selectedCard.longDescription}
                </p>

                {/* Highlights tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedCard.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-rose/30 bg-rose/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cream"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {/* Stats if available */}
                {selectedCard.stats && (
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-cream/10 pt-4">
                    {selectedCard.stats.map((s, idx) => (
                      <div key={idx}>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-cream/50">
                          {s.label}
                        </span>
                        <p className="font-display text-2xl font-bold text-cream">
                          {s.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
