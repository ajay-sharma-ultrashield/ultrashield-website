"use client";
import { useEffect, useRef,ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";




gsap.registerPlugin(ScrollTrigger);

/* ── LOGO DATA ── */
interface Logo {
  id: number;
  name: string;
  render: () => ReactNode;
}

const LOGOS: Logo[] = [
  {
    id: 1,
    name: "Paytm",
    render: () => (
      <span style={{ color: "#00B9F1", fontWeight: 900, fontSize: 35, fontFamily: "Arial, sans-serif", letterSpacing: -0.5 }}>
          <img src="/paytm.png" width={"127px"} height={"40px"}  alt="" />
      </span>
    ),
  },
  {
    id: 2,
    name: "Love Today",
    render: () => (
      <div className="flex flex-col items-center gap-1">
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 2, letterSpacing: 0.5 }}>
          <img src="/love-today.png" width={"90px"} height={"100px"} alt="" />
        </span>
      </div>
    ),
  },
  {
    id: 3,
    name: "G-Mart",
    render: () => (
      <div className="flex flex-col items-center gap-1">
       
        <span   >
          <img src="/g-mart.png" width={"250px"} height={"300px"} alt="" />
        </span>
      </div>
    ),
  },
  {
    id: 4,
    name: "curotiva",
    render: () => (
      <div className="flex items-center gap-2">
        <span>
          <img src="/curotiva.png" width={"130px"} height={"49px"} alt="" />
        </span>
      </div>
    ),
  },
  {
    id: 5,
    name: "Licious",
    render: () => (
      <span >
       <img src="/licious.png" width={"110px"} height={"100px"} style={{ filter: "brightness(0) invert(1)" }} alt="" />
      </span>
    ),
  },
  {
    id: 6,
    name: "PLEEZR",
    render: () => (
      <div className="flex flex-col items-start gap-0.5">
        <span>
          <img src="/pleezr.png" width={"130px"} height={"115px"} style={{ filter: "brightness(0) invert(1)" }} alt="" />
        </span>
      </div>
    ),
  },
  {
    id: 7,
    name: "Anmol",
    render: () => (
      <span >
          <img src="/anmol.png"  width={"120px"} height={"110px"}  alt="" />
      </span>
    ),
  },
  {
    id: 8,
    name: "REWARD",
    render: () => (
      <span style={{ color: "#dd1111", fontWeight: 800, fontSize: 24, fontFamily: "sans-serif", letterSpacing: 1 }}>
       <img src="/reward.png" width={"120px"} height={"115px"}  alt="" />
      </span>
    ),
  },
  {
    id: 9,
    name: "CRANES 24",
    render: () => (
      <div className="flex flex-col items-center gap-1">
        <span>
          <img src="/crane.png" width={"100px"} style={{ filter: "brightness(0) invert(1)" }} height={"100px"} alt="" />
        </span>
       </div>
    ),
  },
  {
    id: 10,
    name: "TUK TUK LOVE",
    render: () => (
      <div className="flex flex-col items-center gap-0.5">
       <span>
        <img src="/tuk-tuk-love.png" width={"140px"} height={"120px"} style={{ filter: "brightness(0) invert(1)" }} alt="TUK TUK LOVE" />
       </span>
      </div>
    ),
  },
];

/* ── LOGO POSITIONS (% based, around center text) ── */
// top-row: 3 logos, middle-row: 2 logos, bottom-row: 3 logos
// Using top/left as % of the section
const LOGO_POSITIONS = [
  { top: "22%",  left: "32%" },  // 0 top-left // paytm 
  { top: "20%",  left: "50%" },  // 1 top-center // love today
  { top: "23%",  left: "65%" },  // 2 top-right  // g-mart
  { top: "35%",  left: "19%"  },  // 3 mid-left //curotiva
  { top: "60%",  left: "76%" },  // 4 mid-right // licious
  { top: "60%",  left: "21%" },  // 5 bottom-left // pleezr
  { top: "74%",  left: "32%" },  // 6 bottom-center //anmol
  { top: "74%",  left: "48%" },  // 7 bottom-right  // reward
  { top: "33%",  left: "79%" },  // 8 upper-right extra // cranes 24
  { top: "74%",  left: "65%"  },  // 9 lower-left extra // tuk tuk love
];

export default function TrustedBy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoTopRef = useRef<HTMLDivElement>(null);
  const videoBotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);


   useEffect(() => {
    if (!sectionRef.current) return;
    
    const ctx = gsap.context(() => {
      // Entry animation
      gsap.from(".logo-container", {
        opacity: 0,
        scale: 0.7,
        duration: 0.7,
        stagger: 0.08,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        }
      });
    }, sectionRef);
    
    return () => ctx.revert();
  }, []);


  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {

      /* ── 1. SECTION ENTRY ── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // Heading
      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        0
      );

      // Subtext
      tl.fromTo(
        subtextRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        0.2
      );

      // Logos
      tl.fromTo(
        logoRefs.current.filter(Boolean),
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration: 0.7, stagger: 0.08, ease: "back.out(1.4)" },
        0.1
      );

      // Videos
      tl.fromTo(
        [videoTopRef.current, videoBotRef.current],
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
        0
      );

      /* ── 2. FLOATING — each logo independently ── */
      logoRefs.current.forEach((el, i) => {
        if (!el) return;
        const dur = 3 + (i % 4) * 0.6;
        const xAmt = 8 + (i % 3) * 5;
        const yAmt = 8 + (i % 4) * 4;

        gsap.to(el, {
          x: `+=${xAmt}`,
          y: `+=${yAmt}`,
          rotation: i % 2 === 0 ? 2 : -2,
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.25,
        });
      });

      /* ── 4. PARALLAX ON SCROLL ── */
      // top logos move up
      logoRefs.current.slice(0, 3).forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });

      // bottom logos move down
      logoRefs.current.slice(5, 8).forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });

      /* ── 5. GLOW PULSE ── */
      gsap.to(glowRef.current, {
        opacity: 0.18,
        scale: 1.08,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── HOVER handlers ── */
  const onLogoEnter = (el: HTMLDivElement | null) => {
    if (!el) return;
    gsap.to(el, { scale: 1.12, duration: 0.3, ease: "power2.out", filter: "brightness(1.4) drop-shadow(0 0 8px rgba(229,213,74,0.5))" });
  };
  const onLogoLeave = (el: HTMLDivElement | null) => {
    if (!el) return;
    gsap.to(el, { scale: 1, duration: 0.3, ease: "power2.out", filter: "brightness(1) drop-shadow(0 0 0px transparent)" });
  };

  return (
    <section
      ref={sectionRef} className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex items-center justify-center"
      style={{ minHeight: "100vh" }}
    >

      {/* ── RADIAL GLOW BEHIND HEADING ── */}
      <div
        ref={glowRef}
        className="absolute z-0 pointer-events-none"
        style={{
          top: "50%", left: "50%",
          // transform: "translate(-50%, -50%)",
          width: 600, height: 300,
          background: "radial-gra    dient(ellipse at center, rgba(229,213,74,0.12) 0%, transparent 70%)",
          opacity: 0.12,
        }}
      />

      {/* ── TOP-LEFT VIDEO ── */}
      <div
        ref={videoTopRef}
        className="absolute z-10 overflow-hidden"
        style={{
          top: "2%", left: "1%",
          width: "clamp(260px, 19vw, 400px)",
          height: "clamp(60px, 19vw, 400px)",
          opacity: 0,
        }}
      >
        <img
            src="/export.gif"
            alt="Coding Animation"
            // fill
            className="object-cover"
            style={{
                // opacity: 0,
                filter: "brightness(0.5)",
                transform: "scale(1.2)",
            }}
            />

        
        {/* right-side fade mask */}
       <div
            className="absolute inset-0"
            style={{
                background:
                "linear-gradient(to right, #050505 0%, transparent 30%)",
            }}
            />

            <div
            className="absolute inset-0"
            style={{
                background:
                "linear-gradient(to left, #050505 0%, transparent 30%)",
            }}
            />

            <div
            className="absolute inset-0"
            style={{
                background:
                "linear-gradient(to bottom, #050505 0%, transparent 30%)",
            }}
            />

            <div
            className="absolute inset-0"
            style={{
                background:
                "linear-gradient(to top, #050505 0%, transparent 30%)",
            }}
            />
      </div>

      {/* ── BOTTOM-RIGHT VIDEO ── */}
      <div
        ref={videoBotRef}
        className="absolute z-10 overflow-hidden"
        style={{
          bottom: "4%", right: "3%",
          width: "clamp(160px, 19vw, 400px)",
          height: "clamp(160px, 19vw, 400px)", 
          border:"none" ,
          opacity: 0,
        }}
      >
         <img
            src="/export.gif"
            alt="Coding Animation"
            // fill
            className="object-cover"
            style={{
                // opacity: 0,
                // filter: "brightness(0.5)",
                filter: "brightness(0.25)",
                transform: "scale(1.2)",
            }}
            />
        {/* left-side fade mask */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                        "linear-gradient(to right, #050505 0%, transparent 30%)",
                    }}
                    />

                    <div
                    className="absolute inset-0"
                    style={{
                        background:
                        "linear-gradient(to left, #050505 0%, transparent 30%)",
                    }}
                    />

                    <div
                    className="absolute inset-0"
                    style={{
                        background:
                        "linear-gradient(to bottom, #050505 0%, transparent 30%)",
                    }}
                    />

                    <div
                    className="absolute inset-0"
                    style={{
                        background:
                        "linear-gradient(to top, #050505 0%, transparent 30%)",
                    }}
                    />
      </div>

      {/* ── LOGOS — absolute positioned ── */}
      {LOGOS.map((logo, i) => {
        const pos = LOGO_POSITIONS[i];
        if (!pos) return null;
        return (
          <div
            key={logo.id}
            ref={(el) => { logoRefs.current[i] = el; }}
            className="absolute z-20 cursor-pointer"
            style={{
              top: pos.top,
              left: pos.left,
              transform: "translate(-50%, -50%)",
              opacity: 0,
              willChange: "transform",
            }}
            onMouseEnter={() => onLogoEnter(logoRefs.current[i])}
            onMouseLeave={() => onLogoLeave(logoRefs.current[i])}
          >
            {logo.render()}
          </div>
        );
      })}

      {/* ── CENTER TEXT ── */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div className="text-center px-6" style={{ maxWidth: 680 }}>
          <div ref={headingRef} style={{ opacity: 0 }}>
            <p
              className="font-light leading-relaxed"
              style={{ color: "rgba(255,255,255,0.65)", fontSize: "clamp(22px, 1.8vw, 28px)", fontFamily: "sans-serif" }}
            >
              Trusted by{" "}
              <span
                style={{
                  fontWeight: 600,
                  background: "linear-gradient(90deg, #E5D54A, #f0c040, #E5D54A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                200+ Founders, startups, and growing businesses
              </span>
            </p>

            <p
              ref={subtextRef}
              className="mt-2 font-light"
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: "clamp(22px, 1.8vw, 28px)",
                opacity: 0,
              }}
            >
              to build secure, scalable, and future-ready digital products.
            </p>
          </div>

          {/* <p
            ref={subtextRef}
            className="mt-2 font-light"
            style={{
              color: "rgba(255,255,255,0.35)",
              fontSize: "clamp(12px, 1.1vw, 14px)",
              opacity: 0,
            }}
          >
            to build secure, scalable, and future-ready digital products.
          </p> */}
        </div>
      </div>

      {/* ── VIGNETTE EDGES ── */}
      <div
        className="absolute inset-0 pointer-events-none z-5"
        style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(5,5,5,0.65) 100%)" }}
      />
    </section>
  );
}