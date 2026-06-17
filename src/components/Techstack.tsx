'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// ---------------------------------------------------------------------------
// 1) DATA — everything is plain config, no runtime geometry math.
//    Coordinates are in a fixed 1000x600 grid. We convert to % so the
//    whole thing scales responsively without any measuring logic.
// ---------------------------------------------------------------------------

const GRID_W = 1000;
const GRID_H = 600;

interface StackBox {
  id: string;
  title: string;
  items: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

const boxes: StackBox[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Astro.js', 'GSAP'],
    x: 30, y: 70, w: 300, h: 170,
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Hadoop'],
    x: 30, y: 270, w: 300, h: 110,
  },
  {
    id: 'mobile',
    title: 'Mobile App',
    items: ['Flutter', 'React Native', 'Kotlin', 'Swift'],
    x: 30, y: 410, w: 300, h: 160,
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Python', 'Rust', 'FastAPI', 'Express.js', 'Go', 'Laravel', 'Spring Boot'],
    x: 370, y: 400, w: 300, h: 180,
  },
  {
    id: 'ai',
    title: 'AI & LLMs',
    items: ['Gemini', 'OpenAI', 'Anthropic', 'Mistral', 'Claude'],
    x: 670, y: 70, w: 300, h: 120,
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Docker', 'CI/CD', 'Cloud Infra'],
    x: 670, y: 220, w: 300, h: 120,
  },
  {
    id: 'integrations',
    title: 'Integrations',
    items: ['Payment gateways', 'CRMs', 'ERPs', 'Messaging APIs', 'Analytics tools', 'LLM APIs'],
    x: 670, y: 410, w: 300, h: 160,
  },
];

const center = { x: 420, y: 255, w: 160, h: 90 };

// Hand-placed bezier paths, each one starts at the edge of a category box
// and ends at the edge of the center "TECH STACK" box — that direction
// matters, it's what makes the dashes look like they flow INTO the center.
const connectorPaths: Record<string, string> = {
  frontend: 'M 330 190 C 380 190 380 250 420 280',
  databases: 'M 330 320 C 370 320 390 312 420 310',
  mobile: 'M 330 460 C 380 460 380 380 420 330',
  backend: 'M 520 400 C 520 370 510 360 500 345',
  ai: 'M 670 160 C 620 160 620 250 580 280',
  cloud: 'M 670 280 C 630 280 610 290 580 300',
  integrations: 'M 670 460 C 620 460 620 370 580 330',
};

const pct = (val: number, total: number) => `${(val / total) * 100}%`;

export default function TechStackDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      // --- entrance: boxes pop in, center box lands last -----------------
      gsap.from('.stack-box', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
      });
      gsap.from('.center-box', {
        opacity: 0,
        scale: 0.7,
        duration: 0.5,
        delay: 0.4,
        ease: 'back.out(1.6)',
      });

      // --- the "running dotted line" effect -------------------------------
      // Each path's start point is the category box, end point is the
      // center box. Animating dashoffset toward a negative multiple of
      // the dash pattern length makes the dashes travel start -> end,
      // i.e. flowing INTO "TECH STACK". repeat:-1 + exact multiple = loop
      // with no visible seam.
      const lines = svgRef.current!.querySelectorAll<SVGPathElement>('.flow-line');
      lines.forEach((line, i) => {
        gsap.set(line, { strokeDasharray: '6 6', strokeDashoffset: 0 });
        gsap.to(line, {
          strokeDashoffset: -24,
          duration: 1.1 + (i % 3) * 0.25, // slight variation so it doesn't look mechanical
          ease: 'none',
          repeat: -1,
        });
      });

      // --- center box gently glows, like it's "receiving" ------------------
      if (centerRef.current) {
        gsap.to(centerRef.current, {
          boxShadow: '0 0 0 6px rgba(250,204,21,0.18), 0 0 32px 6px rgba(250,204,21,0.45)',
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#0a0a0f] text-[#e7e7ee] font-sans p-6 sm:p-10 rounded-2xl">
      <header>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1.5">Technology Stack</h1>
        <p className="text-gray-400 text-xs sm:text-sm mb-7">
          Modern Technology Stack for{' '}
          <span className="text-yellow-400 font-semibold">Scalable Product Engineering</span>
        </p>
      </header>

      <div className="relative w-full aspect-[1000/600]" ref={containerRef}>
        <svg
          ref={svgRef}
          className="absolute inset-0 w-full h-full overflow-visible"
          viewBox={`0 0 ${GRID_W} ${GRID_H}`}
          preserveAspectRatio="none"
        >
          {boxes.map((b) => (
            <path
              key={b.id}
              className="flow-line fill-none stroke-yellow-400 stroke-2 opacity-[0.85] [stroke-linecap:round]"
              d={connectorPaths[b.id]}
            />
          ))}
        </svg>

        {boxes.map((b) => (
          <div
            key={b.id}
            className="stack-box absolute bg-[#12131c] border border-[#26273a] rounded-xl p-3 sm:p-3.5 flex flex-col gap-2 sm:gap-2.5 overflow-hidden"
            style={{
              left: pct(b.x, GRID_W),
              top: pct(b.y, GRID_H),
              width: pct(b.w, GRID_W),
              height: pct(b.h, GRID_H),
            }}
          >
            <h3 className="text-xs sm:text-sm font-semibold text-gray-100 m-0">{b.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {b.items.map((item) => (
                <span
                  key={item}
                  className="text-[10px] sm:text-[11px] text-gray-300 bg-[#1b1c29] border border-[#2c2d3f] rounded-md px-2 py-1 whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div
          ref={centerRef}
          className="stack-box center-box absolute bg-yellow-400 rounded-xl flex items-center justify-center z-10"
          style={{
            left: pct(center.x, GRID_W),
            top: pct(center.y, GRID_H),
            width: pct(center.w, GRID_W),
            height: pct(center.h, GRID_H),
          }}
        >
          <span className="text-[#15151c] font-extrabold text-xs sm:text-sm tracking-wide text-center">
            TECH STACK
          </span>
        </div>
      </div>
    </div>
  );
}