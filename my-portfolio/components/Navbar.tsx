"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/80 shadow-[0_2px_20px_rgba(26,26,26,0.04)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        {/* GG Monogram Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          aria-label="Gokul Gopan Home"
          className="group relative flex items-center gap-1.5 text-left focus:outline-none"
        >
          <span className="font-serif text-2xl font-bold tracking-tight text-foreground">
            G<span className="text-accent">G</span>
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 left-0 h-[2px] w-7 rounded-full bg-gradient-to-r from-accent to-accent-soft transition-all duration-300 group-hover:w-full"
          />
        </button>

        {/* Center Navigation Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1.5 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-accent transition-all duration-300 ${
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
            className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-background/80 px-5 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center rounded-full border border-border p-2 text-foreground"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-b border-border bg-background/95 backdrop-blur-md px-6 pb-6 pt-2">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-2 text-base font-medium transition-colors ${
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
