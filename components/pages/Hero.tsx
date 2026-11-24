import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site-config";
import ResumeButton from "../shared/ResumeModal";
import { MailIcon, LinkedinIcon, GithubIcon } from "@/components/shared/SocialIcons";
import RotatingHeadline from "./RotatingHeadline";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex items-center justify-center min-h-[calc(100vh-80px)] py-12"
      aria-label="Introduction"
    >
      <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center">
        {/* 1. Top: Small size image box */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-border bg-card shrink-0 shadow-sm mb-5">
          <Image
            src="/image/najmul2.png"
            alt={`Portrait of ${SITE.name}`}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 96px, 112px"
            className="object-cover object-top"
          />
        </div>

        {/* 2. Name */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-text leading-tight mb-2 select-text">
          {SITE.name}
        </h1>

        {/* 3. Designation */}
        <p className="text-base sm:text-lg text-text/80 font-medium mb-3 select-text">
          Full Stack Developer / B.Sc in CSE
        </p>

        {/* 4. Bio (5 lines changing every 5s with typewriter effect) */}
        <RotatingHeadline />

        {/* 5. 1 Line Social Links: Email, LinkedIn, GitHub */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-7 text-xs sm:text-sm text-text/90 mb-8">
          {/* Email */}
          <Link
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-2 group text-muted hover:text-text transition-colors select-text"
            aria-label={`Send email to ${SITE.email}`}
          >
            <MailIcon size={17} aria-hidden="true" />
            <span className="font-sans break-all">{SITE.email}</span>
          </Link>

          {/* LinkedIn */}
          <Link
            href={SITE.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 group text-muted hover:text-text transition-colors select-text"
            aria-label="Visit LinkedIn Profile"
          >
            <LinkedinIcon size={17} aria-hidden="true" />
            <span className="font-sans">LinkedIn</span>
          </Link>

          {/* GitHub */}
          <Link
            href={SITE.social.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 group text-muted hover:text-text transition-colors select-text"
            aria-label="Visit GitHub Profile"
          >
            <GithubIcon size={17} aria-hidden="true" />
            <span className="font-sans">GitHub</span>
          </Link>
        </div>

        {/* 6. Action Links: Project and Resume */}
        <div className="flex items-center justify-center gap-8 text-sm font-medium">
          <Link
            href="/projects"
            className="text-text border-b border-text/60 pb-0.5 hover:border-text hover:opacity-80 transition-all font-sans"
          >
            View Project
          </Link>
          <ResumeButton
            resumeUrl={SITE.resumeUrl}
            label="Resume"
            className="text-text border-b border-text/60 pb-0.5 hover:border-text hover:opacity-80 transition-all font-sans cursor-pointer bg-transparent"
          />
        </div>
      </div>
    </section>
  );
}
