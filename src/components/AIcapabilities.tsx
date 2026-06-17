"use client";

import React, { useEffect, useRef, useCallback, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────── TYPES ──────────────────────────── */

type OrbitLabel = {
  text: string;
  angle: number; // degrees
};

type OrbitRingProps = {
  radius: number;
  labels: OrbitLabel[];
  direction: "clockwise" | "counter";
  speed: number;
  glowColor: string;
  index: number;
};

/* ──────────────────────────── DATA ──────────────────────────── */

const ORBIT_LABELS: OrbitLabel[][] = [
  // Ring 1 (inner)
  [
    { text: "AI chatbots", angle: 0 },
    { text: "Virtual assistants", angle: 120 },
    { text: "Customer support automation", angle: 240 },
  ],
  // Ring 2 (middle)
  [
    { text: "Personalized user experiences", angle: 30 },
    { text: "RAG-based knowledge systems", angle: 90 },
    { text: "AI agents & workflow automation", angle: 150 },
    { text: "Recommendation engines", angle: 210 },
    { text: "AI-powered dashboards", angle: 270 },
    { text: "AI copilots", angle: 330 },
  ],
  // Ring 3 (outer)
  [
    { text: "LLM integrations", angle: 15 },
    { text: "Intelligent search", angle: 75 },
    { text: "Predictive analytics", angle: 135 },
    { text: "Document intelligence", angle: 195 },
    { text: "Natural language processing", angle: 255 },
    { text: "Computer vision", angle: 315 },
  ],
];

const PARAGRAPH_SENTENCES = [
  "Most digital products are now expected to be more intelligent, more personalized, and more efficient.","Ultrashield helps businesses integrate AI where it creates real product and operational value — not as a gimmick, but as a practical layer of intelligence.",
  "We work with AI capabilities across mobile apps, SaaS platforms, internal business systems, and customer-facing applications.",
  "Our approach ensures AI becomes a seamless extension of your product, enhancing user experiences and driving measurable business outcomes.",
];

/* ──────────────────────────── ANIMATED TEXT COMPONENT ──────────────────────────── */

function AnimatedText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sentenceRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      sentenceRefs.current.forEach((sentence, i) => {
        if (!sentence) return;

        gsap.fromTo(
          sentence,
          { color: "rgba(255,255,255,0.15)" },
          {
            color: "rgba(255,255,255,0.95)",
            ease: "none",
            scrollTrigger: {
              trigger: sentence,
              start: "top 85%",  
              end: "top 55%",
              scrub: 1.2,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full text-left px-6 ">
      <p className="text-lg md:text-xl leading-relaxed font-light">
        {PARAGRAPH_SENTENCES.map((sentence, i) => (
          <span
            key={i}
            ref={(el) => { sentenceRefs.current[i] = el; }}
            className="inline"
            style={{ color: "rgba(255,255,255,0.15)" }}
          >
            {sentence}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}

/* ──────────────────────────── ORBIT RING COMPONENT ──────────────────────────── */

function OrbitRing({ radius, labels, direction, speed, glowColor, index }: OrbitRingProps) {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ringRef.current) return;

    const rotationDir = direction === "clockwise" ? 360 : -360;

    // Main ring rotation
    const ringTween = gsap.to(ringRef.current, {
      rotation: rotationDir,
      duration: speed,
      ease: "none",
      repeat: -1,
      transformOrigin: "center center",
    });

    // Counter-rotate labels so they stay upright
    const labelElements = ringRef.current.querySelectorAll(".orbit-label");
    labelElements.forEach((label) => {
      gsap.to(label, {
        rotation: -rotationDir,
        duration: speed,
        ease: "none",
        repeat: -1,
        transformOrigin: "center center",
      });
    });


    return () => {
      ringTween.kill();
    };
  }, [direction, speed]);



  return (
    <div
      ref={ringRef}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      style={{ zIndex: 10 - index }}
    >
      {/* SVG Ring Path */}
      <svg
        className="absolute"
        width={radius * 2 + 40}
        height={radius * 2 + 40}
        viewBox={`0 0 ${radius * 2 + 40} ${radius * 2 + 40}`}
        style={{ transform: "translate(-50%, -50%)", left: "50%", top: "50%", position: "absolute" }}
      >
        <defs>
          <linearGradient id={`ringGradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={glowColor} stopOpacity="0.8" />
            <stop offset="50%" stopColor={glowColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0.8" />
          </linearGradient>
          <filter id={`glow-${index}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={radius + 20}
          cy={radius + 20}
          r={radius}
          fill="none"
          stroke={`url(#ringGradient-${index})`}
          strokeWidth="1"
          
          opacity="0.6"
          filter={`url(#glow-${index})`}
        />
        {/* Trail glow */}
        <circle
          cx={radius + 20}
          cy={radius + 20}
          r={radius}
          fill="none"
          stroke={glowColor}
          strokeWidth="0.5"
          opacity="0.2"
        />
      </svg>



      {/* Labels */}
      {labels.map((label, i) => {
        const rad = (label.angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        return (
          <div
            key={i}
            className="orbit-label absolute whitespace-nowrap pointer-events-auto cursor-default"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className="px-3 py-1.5 rounded-full text-xs md:text-sm font-medium backdrop-blur-md"
              style={{
                background: "rgba(10,10,20,0.7)",
                border: `1px solid ${glowColor}40`,
                color: "rgba(255,255,255,0.9)",
                boxShadow: `0 0 20px ${glowColor}20, inset 0 0 10px ${glowColor}10`,
              }}
            >
              {label.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ──────────────────────────── MAIN COMPONENT ──────────────────────────── */

export default function AICapabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const orbitContainerRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLImageElement>(null);

  /* ── Heading Reveal ── */
  useEffect(() => {
    if (!headingRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── Video Pulse ── */
  useEffect(() => {
    if (!videoContainerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(videoContainerRef.current, {
        scale: 1.03,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── No Mouse Parallax ── */
  /* Orbit system stays fixed, does not follow cursor */

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden"
      style={{ background: "#050505" }}
    >
      {/* Background Glow Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left golden glow */}
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(229,213,74,0.35) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Bottom-right cyan glow */}
        <div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Center subtle purple glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 60%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 pt-25 pb-20 px-4 md:px-8 lg:px-12">
        {/* ── HEADING ── */}
        <div className="text-left mb-6 md:mb-8 pl-5">
          <h1
            ref={headingRef}
            className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight max-w-5xl opacity-0"
            style={{ color: "#ffffff" }}
          >
            AI Is Not an Add-On. It Is Becoming the{" "}
            <span
              className="inline"
              style={{
                background: "linear-gradient(135deg, #E5D54A 0%, #f0a020 50%, #E5D54A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Core of Modern Products
            </span>
            .
          </h1>
        </div>

        {/* ── SCROLL-REVEAL PARAGRAPH ── */}
        <div className="mb-18 md:mb-28">
          <AnimatedText />
        </div>

        {/* ── ORBIT VISUALIZATION ── */}
        <div className="relative flex items-center mt-[40px]  justify-center" style={{ minHeight: "500px" }}>
          <div
            ref={orbitContainerRef}
            className="relative"
            style={{ width: "700px", height: "400px", maxWidth: "90vw", maxHeight: "50vw" }}
          >
            {/* Ring 3 - Outer (slow clockwise) */}
            <OrbitRing
              radius={300}
              labels={ORBIT_LABELS[2]}
              direction="clockwise"
              speed={45}
              glowColor="#8b5cf6"
              index={2}
            />

            {/* Ring 2 - Middle (counter-clockwise) */}
            <OrbitRing
              radius={230}
              labels={ORBIT_LABELS[1]}
              direction="counter"
              speed={35}
              glowColor="#8b5cf6"
              index={1}
            />

            {/* Ring 1 - Inner (fast clockwise) */}
            <OrbitRing
              radius={150}
              labels={ORBIT_LABELS[0]}
              direction="clockwise"
              speed={25}
              glowColor="#8b5cf6"
              index={0}
            />

            {/* Center GIF */}
            <div
              ref={videoContainerRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                overflow: "hidden",
              }}
            >
                <img
                ref={videoRef}
                src="/ai.gif"
                alt="AI Core"
                className="w-full h-full object-cover"
                style={{ transform: "scale(1.2)" }}
              />
              {/* Video overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(circle, transparent 35%, rgba(139,92,246,0.3) 100%)",
                }}
              />
            </div>

            {/* Center glow beneath video */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              style={{
                width: "300px",
                height: "300px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />


          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #050505, transparent)",
        }}
      />


    </section>
  );
}