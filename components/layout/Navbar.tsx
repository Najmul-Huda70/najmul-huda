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
      className={`sticky top-0 z-[100] bg-bg/85 backdrop-blur-md transition-all duration-200 border-b ${
        scrolled ? "border-border" : "border-transparent"
      }`}
    >
      <div className="flex items-center justify-between gap-6 px-5 sm:px-[6%] py-3 max-w-[1180px] mx-auto">
        <Link href="/" className="font-serif italic text-lg text-text hover:opacity-75 transition-opacity">
          {SITE.name.split(" ")[0]}.
        </Link>

        <div className="flex items-center gap-4">
          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.3px]">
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

      {/* Mobile slide-down panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-border bg-bg/95 backdrop-blur-lg"
          >
            <div className="flex flex-col px-[6%] py-6 gap-1">
              {activeLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-3 text-[15px] border-b border-border/40 transition-colors ${
                      isActive
                        ? "text-text font-medium"
                        : "text-muted hover:text-text"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="flex items-center gap-5 pt-5">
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
            </div>
          </motion.div>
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
