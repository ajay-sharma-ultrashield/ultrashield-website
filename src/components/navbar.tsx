"use client";

import { useState, useEffect } from "react";
import Image from "../../public/3dot.png";
import "../style/navbar.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/resources" },
  { label: "Contact Us", href: "/contact" },
];

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
  </svg>
);

const SOCIALS = [
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { icon: YouTubeIcon, label: "YouTube", href: "#" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
 useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll && currentScroll > 100) {
        // Down scroll
        setShowHeader(false);
      } else {
        // Up scroll
        setShowHeader(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScroll]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    if (menuOpen) {
      setMounted(true);
      return;
    }

    const t = setTimeout(() => setMounted(false), 1000);
    return () => clearTimeout(t);
  }, [menuOpen]);

  const handleOpen = () => setMenuOpen(true);
  const handleClose = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 bg-[#1a1a1a]${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className={`max-w-7xl mx-auto px-6 lg:px-8 transition-transform duration-300 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}>
          <div className="flex items-center justify-between h-20">
            {/* Left: Hamburger + Logo */}
            <div className="flex items-center gap-3">
              <button
                className={`hamburger-btn   ${menuOpen ? "open" : ""}`}
                onClick={menuOpen ? handleClose : handleOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
              >
                <span className="hamburger-icon">
                  <svg width="20" height="20" viewBox="0 0 14 12" fill="none">
                    <line x1="0" y1="1"  x2="14" y2="1"  stroke="black" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="0" y1="6"  x2="14" y2="6"  stroke="black" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="0" y1="11" x2="14" y2="11" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
                <span className="close-icon">
                  <svg width="20" height="20" viewBox="0 0 14 14" fill="none">
                    <line x1="1" y1="1" x2="13" y2="13" stroke="black" strokeWidth="2.2" strokeLinecap="round"/>
                    <line x1="13" y1="1" x2="1"  y2="13" stroke="black" strokeWidth="2.2" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>

              <div className="flex flex-col leading-tight ">
                <span className="text-white font-extrabold  text-[22px] tracking-[0.18em] font-sans">ULTRASHIELD</span>
                <div className="flex items-center gap-0.5">
                  <span className="text-white font-extrabold   text-[21px] tracking-[0.18em] font-sans">TECHNOLOGY</span>
                  <span className="text-[#E5D54A] font-black text-[12px] pt-1 leading-none">■</span>
                </div>
              </div>
            </div>

            {/* Right: Phone Button */}
            <a
              href="tel:+1234567890" 
              className="w-23 h-12 bg-[#E5D54A] rounded-full flex items-center justify-center shrink-0 no-underline" 
              aria-label="Call us"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {mounted && (
        <div className={`menu-overlay ${menuOpen ? "open" : ""} ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      } transition-transform duration-300`}>
          <div className="menu-left">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="menu-link" onClick={handleClose}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="menu-right">
            <div className="menu-image-wrap">
              <img src={Image.src} alt="Menu Visual" />

              <div className="menu-notch">
                {SOCIALS.map(({ icon: Icon, label, href }) => (
                  <a key={label} href={href} className="social-icon" aria-label={label}>
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}