"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLenisScroll } from "./LenisProvider";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const { scrollTo } = useLenisScroll();
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    scrollTo(`#${id}`, id === "home" ? 0 : -72);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] transition-all duration-300 ${
        scrolled
          ? "bg-[#0c0c0e]/90 backdrop-blur-md"
          : "bg-[#0c0c0e]/75 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 lg:px-10">
        {/* Left: Brand + Availability Pill */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            aria-label="Gokul Gopan Home"
            className="text-left text-xs font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:text-accent cursor-pointer sm:text-sm"
          >
            Gokul Gopan
          </button>

          <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#d98245]" />
            Available for Work
          </span>
        </div>

        {/* Center Navigation Links */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-accent transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-white/[0.02] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-foreground transition-all duration-200 hover:border-accent hover:bg-accent/10 cursor-pointer"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center rounded-full border border-white/[0.12] p-2 text-foreground"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0c0c0e]/95 backdrop-blur-md px-6 pb-6 pt-3">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                      isActive ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => handleNavClick("contact")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-foreground"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4 text-accent" />
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
