"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/shared/ThemeProvider";
import { SITE } from "@/lib/site-config";
import { useSession } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailIcon, LinkedinIcon, GithubIcon } from "@/components/shared/SocialIcons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/services", label: "Services" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
  const user = session?.user;

  const isAdmin = user && session;

  const activeLinks = isAdmin
    ? [...NAV_LINKS, { href: "/admin", label: "Admin" }]
    : NAV_LINKS;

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
    <nav
      className={`sticky top-0 z-[100] bg-bg transition-all duration-200 border-b ${
        scrolled ? "border-border" : "border-transparent"
      }`}
    >
      <div className="flex items-center justify-between gap-6 px-5 sm:px-[6%] py-3.5 max-w-[1180px] mx-auto">
        <Link href="/" className="font-serif italic text-xl text-text hover:opacity-75 transition-opacity">
          {SITE.name.split(" ")[0]}.
        </Link>

        <div className="flex items-center gap-5">
          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8 text-[15px] font-medium tracking-normal">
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
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-text"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop social icons (clean icon only, no border) */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href={SITE.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-text transition-colors"
            >
              <GithubIcon size={18} />
            </Link>
            <Link
              href={SITE.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-text transition-colors"
            >
              <LinkedinIcon size={18} />
            </Link>
            <Link
              href={`mailto:${SITE.email}`}
              aria-label="Email"
              className="text-muted hover:text-text transition-colors"
            >
              <MailIcon size={18} />
            </Link>
          </div>

          {/* Theme toggle */}
          <motion.button
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            whileTap={{ scale: 0.88 }}
            className="w-[34px] h-[34px] rounded-full border border-border flex items-center justify-center text-text text-sm hover:border-text hover:bg-surface2 transition-colors shrink-0"
          >
            <motion.span
              key={theme}
              initial={{ opacity: 0, rotate: -30 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.25 }}
            >
              {theme === "dark" ? "◐" : "◑"}
            </motion.span>
          </motion.button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden w-[34px] h-[34px] rounded-full border border-border flex items-center justify-center text-text hover:border-text transition-colors shrink-0"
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
              className="absolute top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-bg border-l border-border shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="font-serif italic text-lg text-text"
                  >
                    {SITE.name.split(" ")[0]}.
                  </Link>
                  <button
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text hover:border-text transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                {/* Nav Links List */}
                <div className="flex flex-col gap-1 py-6">
                  {activeLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-3 rounded-lg text-[15px] font-medium transition-all ${
                          isActive
                            ? "bg-surface2 text-text font-semibold"
                            : "text-muted hover:text-text hover:bg-surface2/60"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-text" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Footer: Social Links & Theme info */}
              <div className="pt-6 border-t border-border flex flex-col gap-4">
                <div className="flex items-center justify-around py-2 rounded-lg bg-surface2/50 border border-border/50">
                  <Link
                    href={SITE.social.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="text-muted hover:text-text p-2 transition-colors"
                  >
                    <GithubIcon size={19} />
                  </Link>
                  <Link
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="text-muted hover:text-text p-2 transition-colors"
                  >
                    <LinkedinIcon size={19} />
                  </Link>
                  <Link
                    href={`mailto:${SITE.email}`}
                    aria-label="Email"
                    className="text-muted hover:text-text p-2 transition-colors"
                  >
                    <MailIcon size={19} />
                  </Link>
                </div>

                <p className="text-[11px] font-mono text-muted text-center tracking-tight">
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
