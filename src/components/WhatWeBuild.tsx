"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Service = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  cta: string;
  image: string;
};

const SERVICES: Service[] = [
  {
    id: 1,
    title: "AI Product Development",
    description:
      "We design and develop high-performance mobile applications with intelligent features such as AI chatbots, recommendation systems, voice assistance, automation workflows, analytics, and personalized user experiences.",
    tags: ["LLM Integrations", "Scalable Architecture", "AI UX Design"],
    cta: "Know More",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=900&q=80",
  },
  {
    id: 2,
    title: "SaaS Platform Engineering",
    description:
      "We architect multi-tenant SaaS platforms with real-time data pipelines, role-based access control, subscription billing, and cloud-native infrastructure designed for massive scale from day one.",
    tags: ["Multi-Tenant", "Real-Time Data", "Cloud Native"],
    cta: "Know More",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
  },
  {
    id: 3,
    title: "Web & Mobile Applications",
    description:
      "From consumer apps to enterprise dashboards, we craft pixel-perfect, high-performance digital experiences across iOS, Android, and the web with seamless cross-platform performance.",
    tags: ["React Native", "Next.js", "Performance First"],
    cta: "Know More",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&q=80",
  },
  {
    id: 4,
    title: "Scalable Backend Systems",
    description:
      "We build resilient, event-driven backend systems using microservices, serverless architectures, and distributed databases — engineered to handle millions of concurrent users without breaking.",
    tags: ["Microservices", "Serverless", "Distributed DB"],
    cta: "Know More",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=900&q=80",
  },
];

export default function WhatWeBuild() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  // Individual refs for each slide - stable, never re-rendered
  const left0Ref = useRef<HTMLDivElement>(null);
  const left1Ref = useRef<HTMLDivElement>(null);
  const left2Ref = useRef<HTMLDivElement>(null);
  const left3Ref = useRef<HTMLDivElement>(null);

  const right0Ref = useRef<HTMLDivElement>(null);
  const right1Ref = useRef<HTMLDivElement>(null);
  const right2Ref = useRef<HTMLDivElement>(null);
  const right3Ref = useRef<HTMLDivElement>(null);

  const leftRefs = [left0Ref, left1Ref, left2Ref, left3Ref];
  const rightRefs = [right0Ref, right1Ref, right2Ref, right3Ref];

  const [activeIdx, setActiveIdx] = useState(0);
  const isAnimating = useRef(false);
  const scrollAccum = useRef(0);

  /* ── PRELOAD ALL IMAGES ── */
  useEffect(() => {
    SERVICES.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  /* ── SECTION ENTRY ── */
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%", once: true },
      })
        .fromTo(headingRef.current, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }, 0)
        .fromTo(subRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 0.2)
        .fromTo(bookRef.current, { opacity: 0, y: 60, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" }, 0.3);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* ── INITIAL SETUP: Position all slides ── */
  useEffect(() => {
    leftRefs.forEach((ref, i) => {
      const el = ref.current;
      if (!el) return;
      if (i === activeIdx) {
        gsap.set(el, { x: 0, opacity: 1, zIndex: 2 });
      } else {
        gsap.set(el, { x: "100%", opacity: 0, zIndex: 1 });
      }
    });
    rightRefs.forEach((ref, i) => {
      const el = ref.current;
      if (!el) return;
      if (i === activeIdx) {
        gsap.set(el, { x: 0, opacity: 1, zIndex: 2 });
      } else {
        gsap.set(el, { x: "100%", opacity: 0, zIndex: 1 });
      }
    });
  }, []);

  /* ── SMOOTH SLIDE ── */
  const slidePage = useCallback((forward: boolean, nIdx: number) => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const currentLeft = leftRefs[activeIdx].current;
    const currentRight = rightRefs[activeIdx].current;
    const nextLeft = leftRefs[nIdx].current;
    const nextRight = rightRefs[nIdx].current;

    if (!currentLeft || !currentRight || !nextLeft || !nextRight) {
      isAnimating.current = false;
      return;
    }

    const slideOutX = forward ? "-100%" : "100%";
    const slideInX = forward ? "100%" : "-100%";

    // Prepare next slide
    gsap.set(nextLeft, { x: slideInX, opacity: 0, zIndex: 2 });
    gsap.set(nextRight, { x: slideInX, opacity: 0, zIndex: 2 });
    gsap.set([currentLeft, currentRight], { zIndex: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveIdx(nIdx);
        // Reset positions for next time
        gsap.set([currentLeft, currentRight], { x: 0, opacity: 0, zIndex: 1 });
        gsap.set([nextLeft, nextRight], { x: 0, opacity: 1, zIndex: 2 });
        isAnimating.current = false;
      },
    });

    // Current slides out
    tl.to([currentLeft, currentRight], {
      x: slideOutX,
      opacity: 0,
      duration: 0.5,
      ease: "power3.inOut",
    }, 0);

    // Next slides in with slight delay for overlap
    tl.to([nextLeft, nextRight], {
      x: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power3.out",
    }, 0.15);

  }, [activeIdx]);

  /* ── SCROLL ── */
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      if (isAnimating.current) return;
      scrollAccum.current += e.deltaY;
      if (Math.abs(scrollAccum.current) < 60) return;
      const fwd = scrollAccum.current > 0;
      scrollAccum.current = 0;
      const nxt = fwd
        ? (activeIdx + 1) % SERVICES.length
        : (activeIdx - 1 + SERVICES.length) % SERVICES.length;
      slidePage(fwd, nxt);
    };
    book.addEventListener("wheel", handler, { passive: false });
    return () => book.removeEventListener("wheel", handler);
  }, [slidePage, activeIdx]);

  const TextContent = ({ svc, idx }: { svc: Service; idx: number }) => (
    <div className="relative z-10 p-8 md:p-12 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-10 rounded-full flex-shrink-0" style={{ background: "linear-gradient(to bottom,#E5D54A,#f0a020)" }} />
          <div>
            <span className="block text-[10px] font-semibold tracking-[3px] uppercase mb-0.5" style={{ color: "rgba(0,0,0,0.35)" }}>
              Service {String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className="font-bold leading-tight" style={{ color: "#1a1a1a", fontSize: "clamp(20px,2vw,30px)" }}>
              {svc.title}
            </h3>
          </div>
        </div>
        <p className="font-light leading-[1.85]" style={{ color: "rgba(0,0,0,0.55)", fontSize: "clamp(13px,1.05vw,15px)" }}>
          {svc.description}
        </p>
      </div>
      <div className="mt-8">
        <button className="group flex items-center gap-2 mb-5 text-sm font-semibold" style={{ color: "#C4A000" }}>
          <span>{svc.cta}</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
        <div className="flex flex-wrap gap-2">
          {svc.tags.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-[11px]"
              style={{ border: "1px solid rgba(0,0,0,0.08)", color: "rgba(0,0,0,0.35)", background: "rgba(0,0,0,0.02)" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#060606] overflow-hidden py-24 px-4 md:px-10 lg:px-16"
    >
      {/* bg code texture */}
      <div className="absolute right-0 top-0 h-full w-[200px] opacity-[0.04] pointer-events-none select-none overflow-hidden z-0">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="text-[8px] text-green-400 font-mono whitespace-nowrap" style={{ lineHeight: 1.85, paddingLeft: 4 }}>
            {i % 3 === 0 ? `  if (!session) redirect("/login");` : i % 3 === 1 ? `const [s,setS] = useState(null);` : `  return res.status(200).json(data);`}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(229,213,74,0.04) 0%, transparent 70%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E5D54A]/30 to-transparent" />

      {/* ── HEADING ── */}
      <div className="relative z-10 mb-14 max-w-7xl mx-auto">
        <h1 ref={headingRef} className="text-white font-bold leading-tight" style={{ fontSize: "clamp(38px,5.5vw,80px)", opacity: 0 }}>
          What We Build
        </h1>
        <p ref={subRef} className="mt-3 font-light" style={{ fontSize: "clamp(15px,1.6vw,21px)", color: "rgba(255,255,255,0.7)", opacity: 0 }}>
          We Build{" "}
          <span style={{ fontWeight: 600, background: "linear-gradient(90deg,#E5D54A,#f0c530,#E5D54A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Digital Products
          </span>{" "}
          That Are Designed to Scale
        </p>
      </div>

      {/* ── BOOK ── */}
      <div ref={bookRef} className="relative z-10 mx-auto" style={{ opacity: 0, maxWidth: 1100, height:"auto" }}>

        {/* Progress dots */}
        <div className="flex items-center gap-3 mb-5 px-1">
          {SERVICES.map((_, i) => (
            <button key={i} onClick={() => { if (!isAnimating.current) slidePage(i > activeIdx, i); }}
              style={{ width: i === activeIdx ? 32 : 8, height: 8, borderRadius: 99, background: i === activeIdx ? "#E5D54A" : "rgba(255,255,255,0.12)", border: "none", cursor: "pointer", transition: "all 0.35s" }} />
          ))}
          <span className="ml-1 text-xs font-mono" style={{ color: "rgba(255,255,255,0.25)" }}>
            {String(activeIdx + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
          </span>
          <span className="ml-auto text-[11px]" style={{ color: "rgba(255,255,255,0.18)" }}>↕ scroll over book to flip</span>
        </div>

        {/* Book container */}
        <div className="relative grid grid-cols-2 rounded-2xl overflow-hidden"
          style={{
            // border: "1px solid rgba(255,255,255,0.1)",
            height: "auto",
            // boxShadow: "0 2px 0 rgba(255,255,255,0.05) inset, 0 50px 100px rgba(0,0,0,0.8), 0 20px 40px rgba(0,0,0,0.5)",
          }}
        >
          {/* Top highlight edge */}
          <div className="absolute top-0 left-0 right-0 h-[3px] z-40 pointer-events-none rounded-t-2xl"
            // style={{ background: "linear-gradient(to right,rgba(255,255,255,0.12),rgba(255,255,255,0.06) 50%,rgba(255,255,255,0.12))" }}
             />

          {/* Spine */}
          <div className="absolute top-0 bottom-0 z-30 pointer-events-none"
            style={{ left: "50%", width: 3, transform: "translateX(-50%)",  opacity: 0.3 }} />

          {/* ══ LEFT SIDE — WHITE CARD with dark text ══ */}
          <div className="relative overflow-hidden" style={{ background: "#f5f5f5", borderRadius: "16px 16px 16px 16px" ,height:"400px " ,marginRight:"8px" }}>
            <div ref={left0Ref} className="absolute inset-0" style={{ background: "#f5f5f5" }}>
              <TextContent svc={SERVICES[0]} idx={0} />
            </div>
            <div ref={left1Ref} className="absolute inset-0" style={{ background: "#f5f5f5" }}>
              <TextContent svc={SERVICES[1]} idx={1} />
            </div>
            <div ref={left2Ref} className="absolute inset-0" style={{ background: "#f5f5f5" }}>
              <TextContent svc={SERVICES[2]} idx={2} />
            </div>
            <div ref={left3Ref} className="absolute inset-0" style={{ background: "#f5f5f5" }}>
              <TextContent svc={SERVICES[3]} idx={3} />
            </div>
            {/* right-edge shadow for depth */}
            <div className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left,rgba(0,0,0,0.08),transparent)" }} />
          </div>

          {/* ══ RIGHT SIDE — IMAGE ══ */}
          <div className="relative overflow-hidden" style={{ background: "#080808", borderRadius: "16px 16px 16px 16px",height:"400px" ,marginLeft:"8px" }}>
            <div ref={right0Ref} className="absolute inset-0">
              <img src={SERVICES[0].image} alt={SERVICES[0].title} className="absolute inset-0 w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(6,6,6,0.4) 0%,transparent 55%,rgba(6,6,6,0.2) 100%)" }} />
              <div className="absolute left-0 top-0 bottom-0 w-12 pointer-events-none"
                style={{ background: "linear-gradient(to right,rgba(0,0,0,0.3),transparent)" }} />
            </div>
            <div ref={right1Ref} className="absolute inset-0">
              <img src={SERVICES[1].image} alt={SERVICES[1].title} className="absolute inset-0 w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(6,6,6,0.4) 0%,transparent 55%,rgba(6,6,6,0.2) 100%)" }} />
              <div className="absolute left-0 top-0 bottom-0 w-12 pointer-events-none"
                style={{ background: "linear-gradient(to right,rgba(0,0,0,0.3),transparent)" }} />
            </div>
            <div ref={right2Ref} className="absolute inset-0">
              <img src={SERVICES[2].image} alt={SERVICES[2].title} className="absolute inset-0 w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(6,6,6,0.4) 0%,transparent 55%,rgba(6,6,6,0.2) 100%)" }} />
              <div className="absolute left-0 top-0 bottom-0 w-12 pointer-events-none"
                style={{ background: "linear-gradient(to right,rgba(0,0,0,0.3),transparent)" }} />
            </div>
            <div ref={right3Ref} className="absolute inset-0">
              <img src={SERVICES[3].image} alt={SERVICES[3].title} className="absolute inset-0 w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(6,6,6,0.4) 0%,transparent 55%,rgba(6,6,6,0.2) 100%)" }} />
              <div className="absolute left-0 top-0 bottom-0 w-12 pointer-events-none"
                style={{ background: "linear-gradient(to right,rgba(0,0,0,0.3),transparent)" }} />
            </div>
            {/* left-edge curl */}
            <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right,rgba(0,0,0,0.3),transparent)" }} />
          </div>

        </div>

        {/* Nav arrows */}
        <div className="flex items-center justify-end gap-3 mt-6 px-1">
          <button onClick={() => { if (!isAnimating.current) slidePage(false, (activeIdx - 1 + SERVICES.length) % SERVICES.length); }}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.5)", fontSize: 16 }}>←</button>
          <button onClick={() => { if (!isAnimating.current) slidePage(true, (activeIdx + 1) % SERVICES.length); }}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            style={{ border: "1px solid rgba(229,213,74,0.35)", background: "rgba(229,213,74,0.07)", color: "#E5D54A", fontSize: 16 }}>→</button>
        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E5D54A]/20 to-transparent" />
    </section>
  );
}