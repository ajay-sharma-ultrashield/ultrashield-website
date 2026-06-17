"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    title: "Discovery & Product Understanding",
    description:
      "We understand your business model, users, goals, workflows, technical requirements, and growth expectations.",
  },
  {
    title: "Product Strategy & Scope Definition",
    description:
      "We define the right feature set, MVP scope, user journeys, priorities, risks, and execution roadmap.",
  },
  {
    title: "UX Architecture & Design",
    description:
      "We create clean, intuitive, and conversion-friendly product experiences designed around real user behavior.",
  },
  {
    title: "Technical Architecture",
    description:
      "We plan frontend, backend, databases, APIs, cloud infrastructure, third-party integrations, AI layers, and security.",
  },
  {
    title: "Agile Development",
    description:
      "Our engineering team develops the product in structured milestones with regular demos, reviews, and progress visibility.",
  },
  {
    title: "AI Integration & Automation",
    description:
      "We integrate AI workflows, LLMs, automation systems, smart search, recommendation engines, or intelligent dashboards.",
  },
  {
    title: "Testing, Deployment & Scale",
    description:
      "We test, optimize, deploy, and monitor your product for real users, future improvements, and growth.",
  },
];

const W = 800;              // Canvas width
const LEFT_X = 120;         // Left badge X
const RIGHT_X = 680;        // Right badge X
const START_Y = 160;         // Starting Y
const STEP_GAP = 220;       // Vertical gap between steps
const BADGE_R = 20;         // Badge radius
const PILL_MAX_W = 380;     // Max pill width
const PILL_RADIUS = 18;     // Pill corner radius
const CORNER_RADIUS = 60;   // Corner radius for snake path
const TOP_EXTEND = 60;      // Vertical line extends above first badge

function buildSnakePath(count: number): {
  path: string;
  points: { x: number; y: number; isLeft: boolean }[];
} {
  const points: { x: number; y: number; isLeft: boolean }[] = [];

  for (let i = 0; i < count; i++) {
    const y = START_Y + i * STEP_GAP;
    const isLeft = i % 2 === 0;
    const x = isLeft ? LEFT_X : RIGHT_X;
    points.push({ x, y, isLeft });
  }

  const r = CORNER_RADIUS;

  // Start from above, then curve into first point
  let d = `M ${points[0].x} ${points[0].y - TOP_EXTEND}`;

  // Curve from top into first badge (smooth entry)
  d += ` L ${points[0].x} ${points[0].y - r}`;
  d += ` C ${points[0].x} ${points[0].y}, ${points[0].x} ${points[0].y}, ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];

    if (prev.x < curr.x) {
      // Going left to right
      d += ` L ${curr.x - r} ${prev.y}`;
      d += ` C ${curr.x} ${prev.y}, ${curr.x} ${prev.y + r}, ${curr.x} ${prev.y + r}`;
      d += ` L ${curr.x} ${curr.y - r}`;
      d += ` C ${curr.x} ${curr.y}, ${curr.x - r} ${curr.y}, ${curr.x - r} ${curr.y}`;
    } else {
      // Going right to left
      d += ` L ${curr.x + r} ${prev.y}`;
      d += ` C ${curr.x} ${prev.y}, ${curr.x} ${prev.y + r}, ${curr.x} ${prev.y + r}`;
      d += ` L ${curr.x} ${curr.y - r}`;
      d += ` C ${curr.x} ${curr.y}, ${curr.x + r} ${curr.y}, ${curr.x + r} ${curr.y}`;
    }
  }

  // Extend past last point
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y + 50}`;

  return { path: d, points };
}

export default function DevelopmentProcess() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const svgPathFillRef = useRef<SVGPathElement>(null);
  const svgPathBgRef = useRef<SVGPathElement>(null);

  const badgeEls = useRef<(HTMLDivElement | null)[]>([]);
  const pillEls = useRef<(HTMLDivElement | null)[]>([]);

  const SVG_H = START_Y + (STEPS.length - 1) * STEP_GAP + TOP_EXTEND + 100;
  const { path: SNAKE_PATH, points: STEP_POINTS } = buildSnakePath(STEPS.length);

  useEffect(() => {
    // Create temporary SVG to measure path
    const tmpSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    tmpSvg.style.cssText = "position:absolute;opacity:0;pointer-events:none;width:0;height:0;";
    document.body.appendChild(tmpSvg);

    const tmpPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    tmpPath.setAttribute("d", SNAKE_PATH);
    tmpSvg.appendChild(tmpPath);

    const totalLen = tmpPath.getTotalLength();

    if (svgPathFillRef.current) {
      svgPathFillRef.current.style.strokeDasharray = `${totalLen}`;
      svgPathFillRef.current.style.strokeDashoffset = `${totalLen}`;
    }

    // Calculate thresholds for each step point
    const thresholds = STEP_POINTS.map(({ x, y }) => {
      let bestT = 0;
      let bestD = Infinity;

      // Coarse search
      for (let t = 0; t <= totalLen; t += totalLen / 200) {
        const pt = tmpPath.getPointAtLength(t);
        const d = Math.hypot(pt.x - x, pt.y - y);
        if (d < bestD) {
          bestD = d;
          bestT = t;
        }
      }

      // Fine search around best candidate
      const searchRange = totalLen / 100;
      const startT = Math.max(0, bestT - searchRange);
      const endT = Math.min(totalLen, bestT + searchRange);

      for (let t = startT; t <= endT; t += 1) {
        const pt = tmpPath.getPointAtLength(t);
        const d = Math.hypot(pt.x - x, pt.y - y);
        if (d < bestD) {
          bestD = d;
          bestT = t;
        }
      }

      const EARLY_TRIGGER = 0.03;
      return Math.max(0, (bestT / totalLen) - EARLY_TRIGGER);
    });

    document.body.removeChild(tmpSvg);

    const ctx = gsap.context(() => {
      // Header animations
      gsap.fromTo(titleRef.current, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
      });
      gsap.fromTo(subtitleRef.current, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, delay: 0.25, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
      });

      // Scroll animation for path and badges
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 50%",
        end: "bottom 60%",
        scrub: 1.2,
        onUpdate(self) {
          const p = self.progress;

          if (svgPathFillRef.current) {
            svgPathFillRef.current.style.strokeDashoffset = `${totalLen * (1 - p)}`;
          }

          thresholds.forEach((thresh, i) => {
            const badge = badgeEls.current[i];
            const pill = pillEls.current[i];
            if (!badge || !pill) return;

            const isActive = p >= thresh;

            if (isActive) {
              badge.style.background = "#c9aa11";
              badge.style.borderColor = "#ceae0c";
              badge.style.color = "#000";
              badge.style.boxShadow = "0 0 20px rgba(255,212,0,0.5)";
              badge.style.transform = "scale(1)";
            } else {
              badge.style.background = "transparent";
              badge.style.borderColor = "rgba(255,255,255,0.25)";
              badge.style.color = "rgba(255,255,255,0.25)";
              badge.style.boxShadow = "none";
              badge.style.transform = "scale(0.85)";
            }

            if (isActive) {
              pill.style.opacity = "1";
              pill.style.transform = "translateY(0)";
              pill.style.borderColor = "rgba(255,212,0,0.35)";
            } else {
              pill.style.opacity = "0";
              pill.style.transform = "translateY(16px)";
              pill.style.borderColor = "rgba(255,255,255,0.06)";
            }
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <div className="pt-20 pb-12 px-6 text-center">
        <h1
          ref={titleRef}
          className="text-white font-semibold text-3xl md:text-[42px] leading-tight mb-3"
          style={{ opacity: 0 }}
        >
          Development Process
        </h1>
        <p
          ref={subtitleRef}
          className="text-sm md:text-base"
          style={{ opacity: 0, color: "rgba(255,255,255,0.45)" }}
        >
          A Structured Engineering Process{" "}
          <span style={{ color: "#FFD400" }}>From Idea to Launch</span>
        </p>
      </div>

      {/* Timeline */}
      <div
        className="relative mx-auto"
        style={{ width: "100%", maxWidth: W, height: SVG_H }}
      >
        {/* SVG */}
        <svg
          width={W}
          height={SVG_H}
          viewBox={`0 0 ${W} ${SVG_H}`}
          className="absolute inset-0 pointer-events-none"
          style={{ width: "100%", height: "100%" }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFD400" />
              <stop offset="60%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#FF9500" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            ref={svgPathBgRef}
            d={SNAKE_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            ref={svgPathFillRef}
            d={SNAKE_PATH}
            fill="none"
            stroke="url(#pathGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#glow)"
          />
        </svg>

        {/* Steps */}
        {STEPS.map((step, i) => {
          const { x, y, isLeft } = STEP_POINTS[i];

          const pillStyle: React.CSSProperties = isLeft
            ? {
                left: x + BADGE_R + 34,
                right: "auto",
                textAlign: "left" as const,
                maxWidth: PILL_MAX_W,
              }
            : {
                left: "auto",
                right: W - x + BADGE_R + 44,
                textAlign: "left" as const,
                maxWidth: PILL_MAX_W,
              };

          return (
            <React.Fragment key={i}>
              {/* Badge */}
              <div
                ref={(el) => { badgeEls.current[i] = el; }}
                className="absolute flex items-center justify-center rounded-full text-xs font-bold transition-all duration-500"
                style={{
                  width: BADGE_R * 2,
                  height: BADGE_R * 2,
                  left: x - BADGE_R,
                  top: y - BADGE_R - 60,
                  background: "transparent",
                  border: "2px solid rgba(255,255,255,0.25)",
                  color: "rgba(255,255,255,0.25)",
                  transform: "scale(0.85)",
                  zIndex: 2,
                }}
              >
                {i + 1}
              </div>

              {/* Pill */}
              <div
                ref={(el) => { pillEls.current[i] = el; }}
                className="absolute"
                style={{
                  ...pillStyle,
                  top: y - BADGE_R - 78,
                  borderRadius: PILL_RADIUS,
                  padding: "14px 22px",
                  opacity: 0,
                  transform: "translateY(16px)",
                  transition: "opacity 0.5s ease, transform 0.5s ease, border-color 0.5s ease",
                  zIndex: 2,
                }}
              >
                <h3
                  className="font-semibold leading-snug mb-1"
                  style={{ fontSize: "15px", color: "#fff" }}
                >
                  {step.title}
                </h3>
                <p
                  className="leading-relaxed"
                  style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}
                >
                  {step.description}
                </p>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div style={{ height: 80 }} />
    </section>
  );
}