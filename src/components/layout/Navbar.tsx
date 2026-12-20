"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal, ChevronDown } from "lucide-react";
import { navMain, navPortfolio, navContact } from "@/data/content";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      // Clear active section if scrolled to the very top (Hero)
      if (window.scrollY < 200) setActiveSection("");
    };
    window.addEventListener("scroll", handleScroll);

    // Intersection Observer to spy on active sections
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id !== "home") {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Close the dropdown on outside click or Escape
  useEffect(() => {
    if (!isPortfolioOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setIsPortfolioOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPortfolioOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [isPortfolioOpen]);

  const linkClass = (active: boolean) =>
    `text-base font-medium transition-colors relative group ${
      active ? "text-[#44FE54]" : "text-zinc-300 hover:text-[#44FE54]"
    }`;

  const underline = (active: boolean) => (
    <span
      className={`absolute -bottom-1 left-0 h-0.5 bg-[#44FE54] transition-all duration-300 ${
        active ? "w-full" : "w-0 group-hover:w-full"
      }`}
    ></span>
  );

  const portfolioActive = navPortfolio.some((l) => l.href === activeSection);
  const mobileLinks = [...navMain, ...navPortfolio, navContact];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-md border-b border-[#44FE54]/20 shadow-lg shadow-[#44FE54]/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[92%] 2xl:max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 text-2xl font-bold italic tracking-tighter text-white group"
          >
            <Terminal className="h-7 w-7 text-[#44FE54] group-hover:scale-110 transition-transform" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-[#44FE54]">YOUSEF</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
            {navMain.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a key={link.name} href={link.href} className={linkClass(isActive)}>
                  {link.name}
                  {underline(isActive)}
                </a>
              );
            })}

            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={isPortfolioOpen}
                aria-haspopup="true"
                onClick={() => setIsPortfolioOpen((o) => !o)}
                className={`${linkClass(portfolioActive)} inline-flex items-center gap-1`}
              >
                Portfolio
                <ChevronDown className={`h-4 w-4 transition-transform ${isPortfolioOpen ? "rotate-180" : ""}`} />
                {underline(portfolioActive)}
              </button>
              <AnimatePresence>
                {isPortfolioOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-4 w-48 rounded-lg border border-[#44FE54]/20 bg-black/95 backdrop-blur-xl p-2 shadow-lg shadow-[#44FE54]/5"
                  >
                    {navPortfolio.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsPortfolioOpen(false)}
                        className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                          activeSection === link.href
                            ? "text-[#44FE54]"
                            : "text-zinc-300 hover:bg-[#44FE54]/10 hover:text-[#44FE54]"
                        }`}
                      >
                        {link.name}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href={navContact.href} className={linkClass(activeSection === navContact.href)}>
              {navContact.name}
              {underline(activeSection === navContact.href)}
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-[#44FE54] transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 backdrop-blur-xl border-b border-[#44FE54]/20 overflow-hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col px-4 py-4 gap-1 max-h-[80dvh] overflow-y-auto">
              {mobileLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-lg font-medium transition-colors block py-2 border-b border-white/5 ${
                      isActive ? "text-[#44FE54]" : "text-zinc-300 hover:text-[#44FE54]"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
