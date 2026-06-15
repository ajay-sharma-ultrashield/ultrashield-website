"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !videoRef.current) return;

    const ctx = gsap.context(() => {

      // ── Initial state: video centered, hidden (will animate in) ──
      gsap.set(videoRef.current, {
        position: "absolute",
        width: 250,
        height: 78,
        borderRadius: 10,
        top: "45%",
        left: "51.5%",
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        y: 30,
      });

      // ── ENTRANCE ANIMATIONS (on page load / refresh) ──

      gsap.from(".hero-badge", {
        opacity: 0,
        y: -30,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-line", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.2,
      });

      // Video animates in together with the text lines
      gsap.to(videoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.35, // same timing as second hero-line
      });

      gsap.from(".hero-btn", {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        delay: 1,
      });

      // ── SCROLL ANIMATION ──
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=250%",
          scrub: 1.5,
          pin: true,
          pinSpacing: true,
        },
      });

      // Video expands to full screen
    tl.to(
  videoRef.current,
  {
    width: "100vw",
    height: "100vh",
     top: "50%",
  left: "50%",
  xPercent: -50,
  yPercent: -50,
    borderRadius: 0,
    ease: "power2.inOut",
    duration: 1,
  },
  0
);

      // Content fades out
      tl.to(
        contentRef.current,
        { opacity: 0, y: -100, duration: 0.5 },
        0.3
      );

      tl.to(
        ".hero-badge",
        { opacity: 0, scale: 0.8, duration: 0.4 },
        0.2
      );

      tl.to(
        ".hero-btn",
        { opacity: 0, y: 50, duration: 0.4 },
        0.2
      );

      tl.to(
        ".hero-svg",
        { opacity: 0, duration: 0.4 },
        0.2
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-[#060606]"
    >
      {/* BACKGROUND */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at center,
            rgba(231, 213, 49, 0.3) 0%,
            rgba(224, 205, 34, 0.15) 25%,
            rgba(226, 208, 48, 0.08) 45%,
            transparent 75%),
            #060606
          `,
        }}
      />

      {/* EXTRA GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,213,74,0.08),transparent_60%)]" />

      {/* SVG LINES - Desktop */}
      <svg
        className="hero-svg absolute inset-0 w-full h-full z-[2] hidden md:block"
        viewBox="0 0 1340 980"
        preserveAspectRatio="none"
      >
        <path
          d="M 180 560 L 180 700 Q 180 780 260 780 L 380 780 Q 470 780 520 900"
          fill="none" stroke="#E5D54A" strokeWidth="1.5"
          strokeDasharray="8 8" opacity="0.6"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="5s" repeatCount="indefinite" />
        </path>
        <path
          d="M 1260 420 L 1260 560 Q 1260 650 1180 650 L 1080 650 Q 1000 650 1000 760 L 1000 900"
          fill="none" stroke="#E5D54A" strokeWidth="1.5"
          strokeDasharray="8 8" opacity="0.6"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="6s" repeatCount="indefinite" />
        </path>
        <circle r="4" fill="#E5D54A">
          <animateMotion dur="8s" repeatCount="indefinite"
            path="M 180 560 L 180 700 Q 180 780 260 780 L 380 780" />
        </circle>
        <circle r="4" fill="#E5D54A">
          <animateMotion dur="10s" repeatCount="indefinite"
            path="M 1260 420 L 1260 560 Q 1260 650 1180 650 L 1080 650" />
        </circle>
      </svg>

      {/* SVG LINES - Mobile */}
      <svg
        className="hero-svg absolute inset-0 w-full h-full z-[2] md:hidden"
        viewBox="0 0 375 812"
        preserveAspectRatio="none"
      >
        <path
          d="M 30 400 L 30 500 Q 30 580 80 580 L 140 580 Q 200 580 200 700"
          fill="none" stroke="#E5D54A" strokeWidth="1.5"
          strokeDasharray="8 8" opacity="0.6"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="5s" repeatCount="indefinite" />
        </path>
        <path
          d="M 345 350 L 345 450 Q 345 530 295 530 L 235 530 Q 175 530 175 650"
          fill="none" stroke="#E5D54A" strokeWidth="1.5"
          strokeDasharray="8 8" opacity="0.6"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="6s" repeatCount="indefinite" />
        </path>
        <circle r="3" fill="#E5D54A">
          <animateMotion dur="8s" repeatCount="indefinite"
            path="M 30 400 L 30 500 Q 30 580 80 580 L 140 580" />
        </circle>
        <circle r="3" fill="#E5D54A">
          <animateMotion dur="10s" repeatCount="indefinite"
            path="M 345 350 L 345 450 Q 345 530 295 530 L 235 530" />
        </circle>
      </svg>

      {/* BADGES - Desktop */}
      <div className="hero-badge absolute top-14 left-10 z-20 hidden md:block">
        <Badge text="Full source-code ownership" />
      </div>
      <div className="hero-badge absolute top-8 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5D54A]/20 bg-black/40 backdrop-blur-xl">
          <div className="relative w-5 h-5">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#ffb84d]" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#4ade80]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white" />
          </div>
          <span className="text-[11px] text-white/80">
            Trusted by 200+
            <span className="text-[#a855f7]"> clients over worldwide.</span>
          </span>
        </div>
      </div>
      <div className="hero-badge absolute top-14 right-10 z-20 hidden md:block">
        <Badge text="Scalable backend architecture" />
      </div>
      <div className="hero-badge absolute top-[350px] -translate-y-1/2 left-6 z-20 hidden md:block">
        <Badge text="AI-powered product engineering" />
      </div>
      <div className="hero-badge absolute top-[290px] -translate-y-1/2 right-6 z-20 hidden md:block">
        <Badge text="Global client experience" />
      </div>

      {/* BADGES - Mobile */}
      <div className="hero-badge absolute top-4 left-4 z-20 md:hidden">
        <BadgeMobile text="Full source-code" />
      </div>
      <div className="hero-badge absolute top-4 right-4 z-20 md:hidden">
        <BadgeMobile text="Scalable backend" />
      </div>
      <div className="hero-badge absolute top-[45%] -translate-y-1/2 left-3 z-20 md:hidden">
        <BadgeMobile text="AI-powered" />
      </div>
      <div className="hero-badge absolute top-[40%] -translate-y-1/2 right-3 z-20 md:hidden">
        <BadgeMobile text="Global client" />
      </div>

      {/* CONTENT — text only, no video inside */}
      <div
        ref={contentRef}
        className="relative z-[100] h-full flex flex-col items-center justify-center px-4 text-center"
      >
        <h1 className="hero-line text-white text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light">
          Building Future-Ready
        </h1>

        <div className="hero-line flex items-center gap-2 sm:gap-4 mt-2 flex-wrap justify-center">
          <span className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold">
            Intelligent
          </span>

          {/* Invisible spacer — keeps text layout stable while video sits on top */}
          <div style={{ width: 250, height: 58 }} aria-hidden="true" />

          <span className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light">
            Platforms
          </span>
        </div>

        <h2 className="hero-line mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold">
          <span className="text-white">Powered </span>
          <span
            style={{
              background: "linear-gradient(90deg,#E5D54A,#c084fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            By
          </span>
          <span> </span>
          <span
            style={{
              background: "linear-gradient(90deg,#a855f7,#ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            AI.
          </span>
        </h2>

        <p className="hero-line mt-4 sm:mt-6 text-white/45 max-w-2xl text-sm sm:text-base px-4">
          We engineer high-performance mobile apps, SaaS ecosystems, and
          scalable software engines for startups and enterprises worldwide.
        </p>
      </div>

      {/* VIDEO BOX — independent, GSAP controls position fully */}
      <div
        ref={videoRef}
        className="absolute overflow-hidden border px-5 border-white/10"
        style={{
          width: 270,
          height: 84,
          borderRadius: 10,
          top: "50%",  
          left: "50%",
          // transform: "translate(-50%, -50%)",
          background: "linear-gradient(135deg,#0f172a,#1e3a8a,#0f172a)",
          boxShadow: "0 0 40px rgba(59,130,246,.35)",
          zIndex: 9999,
          opacity: 0, // GSAP will animate this in
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="/video/homepage-video.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent" />
      </div>

      {/* BUTTONS */}
      <div className="absolute left-1/2 top-[72%] -translate-x-1/2 flex gap-3 z-[999]">
        <button
          className="
            hero-btn w-[220px] h-[56px] rounded-lg
            bg-[#E5D54A] text-black text-[14px] font-semibold
            shadow-[0_0_30px_rgba(229,213,74,.25)]
            hover:scale-105 transition-all
          "
        >
          Discuss Your Product Idea
        </button>
        <button
          className="
            hero-btn w-[200px] h-[56px] rounded-lg
            border border-white/15 bg-black/30 backdrop-blur-md
            text-white text-[14px] font-medium
            hover:border-[#E5D54A]/40 transition-all
          "
        >
          Explore Our Work
        </button>
      </div>
    </section>
    
  );
}

function Badge({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 backdrop-blur-md px-3 py-3">
      <span className="w-2 h-2 rounded-full bg-[#E5D54A]" />
      <span className="text-xs text-white/70">{text}</span>
    </div>
  );
}

function BadgeMobile({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-black/40 backdrop-blur-md px-2 py-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-[#E5D54A]" />
      <span className="text-[10px] text-white/70">{text}</span>
    </div>
  );
}