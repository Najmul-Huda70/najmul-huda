"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/shared/ThemeProvider";
import { SITE } from "@/lib/site-config";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
} from "@/components/shared/SocialIcons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const activeLinks = NAV_LINKS;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <nav className="relative z-[100] bg-bg">
      <div className="flex items-center justify-between gap-6 px-4 sm:px-5 lg:px-6 py-4 max-w-[1240px] mx-auto">
        <Link
          href="/"
          className="font-sans font-bold tracking-tight text-[26px] text-brand hover:opacity-80 transition-opacity"
        >
          {SITE.name.split(" ")[0]}.
        </Link>

        <div className="flex items-center gap-5">
          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8 text-[17px] font-medium tracking-normal">
            {activeLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative py-1 transition-colors duration-200 group"
                >
                  <span
                    className={
                      isActive
                        ? "text-text font-medium"
                        : "text-muted group-hover:text-text"
                    }
                  >
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-brand-surface"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Theme toggle */}
          <motion.button
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            whileTap={{ scale: 0.92 }}
            className="w-8 h-8 rounded-md flex items-center justify-center text-text2 hover:text-brand hover:bg-surface2/60 transition-colors shrink-0"
          >
            <motion.span
              key={theme}
              initial={{ opacity: 0, rotate: -30 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </motion.span>
          </motion.button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden w-8 h-8 rounded-md flex items-center justify-center text-text2 hover:text-brand hover:bg-surface2/60 transition-colors shrink-0"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* Mobile Right-Side Sheet Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[150] md:hidden">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Slide-in Right Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="absolute top-0 right-0 bottom-0 w-[220px] bg-bg border-l border-border shadow-xl flex flex-col justify-between p-5 overflow-y-auto"
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="font-sans font-bold tracking-tight text-lg text-brand"
                  >
                    {SITE.name.split(" ")[0]}.
                  </Link>
                  <button
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-7 h-7 rounded-md border border-border flex items-center justify-center text-text2 hover:text-text hover:border-text transition-colors"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                {/* Nav Links List */}
                <div className="flex flex-col gap-1 py-4">
                  {activeLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? "border-l-2 border-brand bg-brand-surface/15 rounded-r-lg text-text font-semibold"
                            : "rounded-lg text-text2 hover:text-text hover:bg-surface2/50"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Footer */}
              <div className="pt-4 border-t border-border flex flex-col gap-3">
                <div className="flex items-center justify-center gap-3">
                  <Link
                    href={SITE.social.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-8 h-8 rounded-lg border border-border bg-surface flex items-center justify-center text-text2 hover:border-brand/50 hover:text-brand transition-colors"
                  >
                    <GithubIcon size={16} />
                  </Link>
                  <Link
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-lg border border-border bg-surface flex items-center justify-center text-text2 hover:border-brand/50 hover:text-brand transition-colors"
                  >
                    <LinkedinIcon size={16} />
                  </Link>
                  <Link
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-8 h-8 rounded-lg border border-border bg-surface flex items-center justify-center text-text2 hover:border-brand/50 hover:text-brand transition-colors"
                  >
                    <FacebookIcon size={16} />
                  </Link>
                </div>

                <p className="text-[11px] font-mono text-text3 text-center">
                  © {new Date().getFullYear()} {SITE.name}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <motion.line
        animate={open ? { x1: 5, y1: 5, x2: 19, y2: 19 } : { x1: 4, y1: 7, x2: 20, y2: 7 }}
        transition={{ duration: 0.2 }}
        x1="4" y1="7" x2="20" y2="7"
      />
      <motion.line
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        x1="4" y1="12" x2="20" y2="12"
      />
      <motion.line
        animate={open ? { x1: 5, y1: 19, x2: 19, y2: 5 } : { x1: 4, y1: 17, x2: 20, y2: 17 }}
        transition={{ duration: 0.2 }}
        x1="4" y1="17" x2="20" y2="17"
      />
    </svg>
  );
}
