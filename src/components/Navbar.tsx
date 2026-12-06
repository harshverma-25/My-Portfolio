"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HiMenu, HiX, HiArrowRight } from "react-icons/hi";
import { navLinks, socialLinks } from "../data/navigation";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const currentSection = pathname === "/projects" ? "projects" : activeSection;

  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    navLinks.forEach((link) => {
      const element = document.getElementById(link.href.slice(1));
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname !== "/") {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      router.push("/" + href);
      return;
    }

    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    if (element) {
      const offset = 88;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      window.history.pushState(null, "", href);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="fixed top-4 left-0 right-0 z-[100] flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="pointer-events-auto relative flex items-center justify-between w-full max-w-2xl rounded-full bg-[#1C1C1E]/85 backdrop-blur-md border border-white/[0.06] px-4 py-2"
      >
        {/* Brand */}
        <Link
          href="/#home"
          onClick={(e) => handleSmoothScroll(e, "#home")}
          className="text-sm font-semibold text-white tracking-tight flex items-center gap-2 pl-1.5"
          aria-label="Harsh Verma Portfolio"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>
            harsh<span className="text-[#8E8E93] font-normal">.dev</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          <div className="flex items-center gap-0.5 rounded-full bg-[#262628] p-1">
            {navLinks.map((link) => {
              const isActive = currentSection === link.href.slice(1);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200",
                    isActive ? "text-white" : "text-[#8E8E93] hover:text-[#D1D1D6]"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 bg-[#48484A] rounded-full"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="w-px h-4 bg-white/[0.08] mx-2" />

          <div className="flex items-center gap-1">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#8E8E93] hover:text-white rounded-full hover:bg-[#262628] transition-colors duration-200"
                aria-label={link.name}
                title={link.name}
              >
                <link.icon size={14} />
              </a>
            ))}
          </div>

          <Link
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, "#contact")}
            className="ml-1.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#3A3A3C] hover:bg-[#48484A] text-white text-xs font-semibold transition-all duration-200 active:scale-[0.98]"
          >
            <span>Hire Me</span>
            <HiArrowRight size={12} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-[#D1D1D6] hover:text-white rounded-full bg-[#262628] hover:bg-[#3A3A3C] transition-colors duration-200"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <HiX size={18} /> : <HiMenu size={18} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-[calc(100%+10px)] left-0 right-0 p-4 bg-[#1C1C1E] border border-white/[0.06] rounded-[28px] md:hidden flex flex-col gap-1.5"
            >
              {navLinks.map((link) => {
                const isActive = currentSection === link.href.slice(1);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-full text-sm font-medium transition-colors duration-200",
                      isActive
                        ? "bg-[#3A3A3C] text-white"
                        : "text-[#D1D1D6] hover:bg-[#262628] hover:text-white"
                    )}
                  >
                    <link.icon size={17} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}

              <div className="h-px bg-white/[0.06] my-1.5 mx-2" />

              <div className="flex items-center justify-around py-1">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 text-[#8E8E93] hover:text-white rounded-full bg-[#262628] hover:bg-[#3A3A3C] transition-colors duration-200"
                    aria-label={link.name}
                  >
                    <link.icon size={16} />
                  </a>
                ))}
              </div>

              <Link
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                className="mt-1 flex items-center justify-center gap-2 w-full py-3 bg-[#3A3A3C] hover:bg-[#48484A] text-white rounded-full text-sm font-semibold transition-colors duration-200 active:scale-[0.98]"
              >
                <span>Hire Me</span>
                <HiArrowRight size={15} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
