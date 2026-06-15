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
  particleCount: number;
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
  "Most digital products are now expected to be more intelligent, more personalized, and more efficient.",
  "Ultrashield helps businesses integrate AI where it creates real product and operational value — not as a gimmick, but as a practical layer of intelligence.",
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
    <div ref={containerRef} className="max-w-3xl mx-auto text-center px-6">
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

function OrbitRing({ radius, labels, direction, speed, glowColor, particleCount, index }: OrbitRingProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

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

    // Particle pulse animation
    particlesRef.current.forEach((particle, i) => {
      if (!particle) return;
      gsap.to(particle, {
        opacity: 0.3,
        scale: 1.5,
        duration: 1.5 + Math.random() * 1,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: i * 0.3,
      });
    });

    return () => {
      ringTween.kill();
    };
  }, [direction, speed]);

  // Generate particles
  const particles = useMemo(() => {
    return Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * 360;
      const rad = (angle * Math.PI) / 180;
      const x = Math.cos(rad) * radius;
      const y = Math.sin(rad) * radius;
      const size = 2 + Math.random() * 3;
      return { x, y, size, angle };
    });
  }, [particleCount, radius]);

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
          strokeDasharray="8 4 2 4"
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

      {/* Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          ref={(el) => { if (el) particlesRef.current[i] = el; }}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `calc(50% + ${p.x}px)`,
            top: `calc(50% + ${p.y}px)`,
            transform: "translate(-50%, -50%)",
            backgroundColor: glowColor,
            boxShadow: `0 0 ${p.size * 3}px ${glowColor}`,
            opacity: 0.8,
          }}
        />
      ))}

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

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

  /* ── Mouse Parallax ── */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!orbitContainerRef.current) return;
    const rect = orbitContainerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseRef.current.x = (e.clientX - centerX) / rect.width;
    mouseRef.current.y = (e.clientY - centerY) / rect.height;

    gsap.to(orbitContainerRef.current, {
      x: mouseRef.current.x * 15,
      y: mouseRef.current.y * 15,
      duration: 0.8,
      ease: "power2.out",
    });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden"
      style={{ background: "#050505" }}
    >
      {/* Background Glow Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left blue glow */}
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Bottom-right golden glow */}
        <div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(234,179,8,0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Center subtle glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 60%)",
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
      <div className="relative z-10 pt-32 pb-20 px-4 md:px-8 lg:px-16">
        {/* ── HEADING ── */}
        <div className="text-center mb-16 md:mb-24">
          <h1
            ref={headingRef}
            className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-5xl mx-auto opacity-0"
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
        <div className="mb-20 md:mb-32">
          <AnimatedText />
        </div>

        {/* ── ORBIT VISUALIZATION ── */}
        <div className="relative flex items-center justify-center" style={{ minHeight: "700px" }}>
          <div
            ref={orbitContainerRef}
            className="relative"
            style={{ width: "700px", height: "700px", maxWidth: "90vw", maxHeight: "90vw" }}
          >
            {/* Ring 3 - Outer (slow clockwise) */}
            <OrbitRing
              radius={380}
              labels={ORBIT_LABELS[2]}
              direction="clockwise"
              speed={45}
              glowColor="#3b82f6"
              particleCount={24}
              index={2}
            />

            {/* Ring 2 - Middle (counter-clockwise) */}
            <OrbitRing
              radius={280}
              labels={ORBIT_LABELS[1]}
              direction="counter"
              speed={35}
              glowColor="#8b5cf6"
              particleCount={18}
              index={1}
            />

            {/* Ring 1 - Inner (fast clockwise) */}
            <OrbitRing
              radius={130}
              labels={ORBIT_LABELS[0]}
              direction="clockwise"
              speed={25}
              glowColor="#06b6d4"
              particleCount={12}
              index={0}
            />

            {/* Center Video */}
            <div
              ref={videoContainerRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              style={{
                width: "160px",
                height: "160px",
                borderRadius: "50%",
                overflow: "hidden",
                boxShadow: `
                  0 0 40px rgba(139,92,246,0.5),
                  0 0 80px rgba(59,130,246,0.3),
                  0 0 120px rgba(6,182,212,0.2),
                  inset 0 0 30px rgba(139,92,246,0.3)
                `,
                border: "2px solid rgba(139,92,246,0.4)",
              }}
            >
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ transform: "scale(1.2)" }}
              >
                <source
                  src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-futuristic-interface-9968-large.mp4"
                  type="video/mp4"
                />
              </video>
              {/* Video overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(circle, transparent 40%, rgba(139,92,246,0.3) 100%)",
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
                background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            {/* Floating particles around center */}
            {Array.from({ length: 20 }).map((_, i) => {
              const angle = (i / 20) * 360;
              const dist = 180 + Math.random() * 120;
              const rad = (angle * Math.PI) / 180;
              const x = Math.cos(rad) * dist;
              const y = Math.sin(rad) * dist;
              return (
                <div
                  key={`float-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: 1 + Math.random() * 2,
                    height: 1 + Math.random() * 2,
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    background: i % 3 === 0 ? "#3b82f6" : i % 3 === 1 ? "#8b5cf6" : "#06b6d4",
                    opacity: 0.4 + Math.random() * 0.4,
                    boxShadow: `0 0 6px ${i % 3 === 0 ? "#3b82f6" : i % 3 === 1 ? "#8b5cf6" : "#06b6d4"}`,
                    animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                    animationDelay: `${Math.random() * 3}s`,
                  }}
                />
              );
            })}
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

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-10px); }
        }
      `}</style>
    </section>
  );
}