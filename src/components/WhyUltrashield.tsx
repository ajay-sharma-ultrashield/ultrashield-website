"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Types ───────────────────────────────────────────────────────────────────

interface Feature {
  id: number;
  heading: string;
  paragraph: string;
  icon: React.ReactNode;
}

// ─── Icon Components ─────────────────────────────────────────────────────────

const IconProductFirst = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <circle cx="24" cy="20" r="10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M24 10V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M24 32v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M14 20H12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M36 20h-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M17 13l-1.5-1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M32.5 27.5L31 26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M31 13l1.5-1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M15.5 27.5L17 26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M20 36h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M21 39h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <line x1="24" y1="30" x2="24" y2="36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconAI = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <rect x="8" y="14" width="22" height="20" rx="3" stroke="currentColor" strokeWidth="1.8"/>
    <circle cx="36" cy="14" r="6" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M33 14h6M36 11v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M14 22h10M14 26h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M30 26l4 4 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconScalable = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <rect x="8" y="8" width="32" height="26" rx="3" stroke="currentColor" strokeWidth="1.8"/>
    <rect x="12" y="13" width="24" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M20 34v6M28 34v6M14 40h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="28" cy="21" r="3" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M18 25l4-4 3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconMobile = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <rect x="14" y="6" width="14" height="24" rx="3" stroke="currentColor" strokeWidth="1.8"/>
    <circle cx="21" cy="26" r="1" fill="currentColor"/>
    <rect x="30" y="16" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M33 30h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M17 36v4M25 36v4M12 40h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconTransparent = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M24 14v10l6 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 8l-4-4M32 8l4-4M8 16l-4-4M40 16l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="24" cy="24" r="3" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M14 38l3-3M34 38l-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const IconSourceCode = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
    <path d="M16 18l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M32 18l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M27 12l-6 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// ─── Features Data ────────────────────────────────────────────────────────────

const FEATURES: Feature[] = [
  {
    id: 1,
    heading: "Product-First Thinking",
    paragraph:
      "Before development begins, we focus on product clarity: what should be built, why it matters, who will use it, and how it can scale.",
    icon: <IconProductFirst />,
  },
  {
    id: 2,
    heading: "AI-First Engineering Mindset",
    paragraph:
      "We help businesses identify where AI can improve user experience, automate workflows, reduce manual operations, or create a stronger competitive advantage.",
    icon: <IconAI />,
  },
  {
    id: 3,
    heading: "Scalable Architecture",
    paragraph:
      "We build applications with backend, database, cloud, security, and API architecture that can support growth beyond the first launch.",
    icon: <IconScalable />,
  },
  {
    id: 4,
    heading: "Mobile & SaaS Expertise",
    paragraph:
      "Our team understands the complexity of building mobile-first products, SaaS platforms, dashboards, admin systems, APIs, and cloud-connected ecosystems.",
    icon: <IconMobile />,
  },
  {
    id: 5,
    heading: "Transparent Execution",
    paragraph:
      "From discovery to delivery, we keep the process structured, documented, and communication-driven so founders and business teams always know where the product stands.",
    icon: <IconTransparent />,
  },
  {
    id: 6,
    heading: "Full Source-Code Ownership",
    paragraph:
      "You own your product, your code, and your digital assets. We build with long-term ownership and maintainability in mind.",
    icon: <IconSourceCode />,
  },
];

// ─── FeatureRow Component ─────────────────────────────────────────────────────

interface FeatureRowProps {
  feature: Feature;
  isLeft: boolean; // icon on left = true, icon on right = false
  rowIndex: number;
}

function FeatureRow({ feature, isLeft, rowIndex }: FeatureRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hLineRef = useRef<SVGSVGElement>(null);
  const vLineRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const row = rowRef.current;
      const icon = iconRef.current;
      const content = contentRef.current;
      const hLine = hLineRef.current;
      const vLine = vLineRef.current;

      if (!row || !icon || !content) return;

      // ── Row slide-in animation ──
      const xFrom = isLeft ? -100 : 100;
      gsap.fromTo(
        [icon, content],
        { opacity: 0, x: xFrom, y: 20 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: row,
            start: "top 80%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // ── Icon float on reveal ──
      gsap.fromTo(
        icon,
        { y: 24 },
        {
          y: 0,
          duration: 1.1,
          ease: "elastic.out(1, 0.6)",
          scrollTrigger: {
            trigger: row,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // ── Yellow line animations with scrub (SVG polygon) ──
      const scrubTrigger = {
        trigger: row,
        start: "top 85%",
        end: "top 35%",
        scrub: 1.2,
      };

      if (hLine) {
        const hPoly = hLine.querySelector("polygon");
        gsap.fromTo(hLine, { scaleX: 0.3 }, { scaleX: 1, ease: "none", scrollTrigger: scrubTrigger });
        if (hPoly) {
          gsap.fromTo(hPoly, { fill: "rgba(255,255,255,0.25)" }, { fill: "#E6C229", ease: "none", scrollTrigger: scrubTrigger });
        }
      }

      if (vLine) {
        const vPoly = vLine.querySelector("polygon");
        gsap.fromTo(vLine, { scaleY: 0.3 }, { scaleY: 1, ease: "none", scrollTrigger: scrubTrigger });
        if (vPoly) {
          gsap.fromTo(vPoly, { fill: "rgba(255,255,255,0.25)" }, { fill: "#b3941b", ease: "none", scrollTrigger: scrubTrigger });
        }
      }
    });

    return () => ctx.revert();
  }, [isLeft, rowIndex]);

  // Hover handlers
  const handleMouseEnter = () => {
    if (!rowRef.current) return;
    const icon = iconRef.current;
    const heading = rowRef.current.querySelector<HTMLElement>("[data-heading]");
    const hPoly = hLineRef.current?.querySelector("polygon");
    const vPoly = vLineRef.current?.querySelector("polygon");

    if (icon) gsap.to(icon, { scale: 1.08, duration: 0.3, ease: "power2.out" });
    if (heading) gsap.to(heading, { x: 5, duration: 0.3, ease: "power2.out" });
    if (hPoly) gsap.to(hPoly, { fill: "#b3941b", filter: "drop-shadow(0 0 6px rgba(230,194,41,0.7))", duration: 0.3 });
    if (vPoly) gsap.to(vPoly, { fill: "#b3941b", filter: "drop-shadow(0 0 6px rgba(230,194,41,0.7))", duration: 0.3 });
  };

  const handleMouseLeave = () => {
    if (!rowRef.current) return;
    const icon = iconRef.current;
    const heading = rowRef.current.querySelector<HTMLElement>("[data-heading]");
    const hPoly = hLineRef.current?.querySelector("polygon");
    const vPoly = vLineRef.current?.querySelector("polygon");

    if (icon) gsap.to(icon, { scale: 1, duration: 0.3, ease: "power2.inOut" });
    if (heading) gsap.to(heading, { x: 0, duration: 0.3, ease: "power2.inOut" });
    if (hPoly) gsap.to(hPoly, { fill: "#b3941b", filter: "none", duration: 0.4 });
    if (vPoly) gsap.to(vPoly, { fill: "#b3941b", filter: "none", duration: 0.4 });
  };

  interface ContentBlockProps {
  isLeft: boolean;
}

const ContentBlock = ({ isLeft }: ContentBlockProps) => (
    <div
      ref={contentRef}
      className={`flex-1 relative flex flex-col ${isLeft ? "pl-6" : "pr-6"}`}
    >
      {/* Vertical pointed line — only as tall as the content block */}
      <svg
        ref={vLineRef}
        className={`absolute top-0 bottom-0 h-full ${isLeft ? "left-0" : "right-0"}`}
        style={{
          width: 3,
          transform: "scaleY(0.3)",
          transformOrigin: "top center",
          overflow: "visible",
        }}
        preserveAspectRatio="none"
        viewBox="0 0 6 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="3,0 6,8 6,92 3,100 0,92 0,8"
          fill="rgba(255,255,255,0.25)"
        />
      </svg>

      <h3
        data-heading
        className="text-[1.25rem] font-bold text-gray-900 mb-3 tracking-tight leading-snug"
      >
        {feature.heading}
      </h3>
      <p className="text-gray-500 text-[0.95rem] leading-relaxed font-normal mb-5" style={{ maxWidth: "100%" }}>
        {feature.paragraph}
      </p>

      {/* Horizontal pointed line — stretches to match paragraph width naturally */}
      <svg
        ref={hLineRef}
        className="w-full"
        style={{
          height: 3,
          transform: "scaleX(0.3)",
          transformOrigin: "left center",
          display: "block",
          overflow: "visible",
          maxWidth: "100%",
        }}
        preserveAspectRatio="none"
        viewBox="0 0 100 6"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="0,3 8,0 92,0 100,3 92,6 8,6"
          fill="rgba(255,255,255,0.25)"
        />
      </svg>
    </div>
  );

  const IconBlock = () => (
    <div
      ref={iconRef}
      className="flex-shrink-0 flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.1)] text-gray-800 md:w-[88px] md:h-[88px]"
    >
      {feature.icon}
    </div>
  );

  return (
    <div
      ref={rowRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative py-10 cursor-default"
    >
      {/* Top divider */}
      {rowIndex > 0 && (
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gray-200" />
      )}

      {/* Mobile: always icon top, content below */}
      <div className="flex flex-col gap-6 md:hidden">
        <div className="flex justify-center">
          <div className="flex-shrink-0 flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.1)] text-gray-800">
            {feature.icon}
          </div>
        </div>
        <ContentBlock isLeft={true} />
      </div>

      {/* Desktop: alternating layout */}
      <div
        className={`hidden md:flex items-stretch gap-10 lg:gap-14 ${
          isLeft ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {/* Icon wrapper — fixed width, centered */}
        <div className="flex-shrink-0 flex items-center justify-center w-[100px]">
          <IconBlock />
        </div>
        {/* Content takes remaining width */}
        <div className="flex-1 min-w-0">
          <ContentBlock isLeft={isLeft} />
        </div>
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function WhyUltrashield() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 80 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
      ).fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.9"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f5f5f5] py-20 md:py-28"
      aria-label="Why choose Ultrashield"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="mb-14 md:mb-20">
          <h2
            ref={titleRef}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-none tracking-tight mb-3"
            style={{ opacity: 0 }}
          >
            Why Ultrashield
          </h2>
          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-gray-500 font-normal"
            style={{ opacity: 0 }}
          >
            Why Businesses Choose{" "}
            <span className="text-[#E6C229] font-semibold">
              Ultrashield Technology
            </span>
          </p>
        </div>

        {/* ── Feature Rows ── */}
        <div>
          {FEATURES.map((feature, index) => (
            <FeatureRow
              key={feature.id}
              feature={feature}
              isLeft={index % 2 === 0}
              rowIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}