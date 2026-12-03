import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site-config";
import ResumeButton from "@/components/shared/ResumeModal";
import StatCounter from "@/components/shared/StatCounter";
import FastSectionSnap from "./FastSectionSnap";
import HeroRoleTypewriter from "./HeroRoleTypewriter";
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
} from "@/components/shared/SocialIcons";
import { WatermarkHeading } from "@/components/ui/watermark-heading";
import { Button } from "@/components/ui/button";
import {
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionWrapper";

const HERO_STATS = [
  { value: "1+", label: "Years Experience" },
  { value: "20+", label: "Projects" },
  { value: "500+", label: "Problems Solved" },
];

const ABOUT_SKILLS = [
  "Next.js",
  "TypeScript",
  "React",
  "Node.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Problem Solving",
];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-x-hidden" aria-label="Introduction and About">
      {/* Fast flip snap trigger */}
      <FastSectionSnap />

      {/* HERO BLOCK */}
      <div className="relative flex items-center min-h-0 lg:min-h-[calc(100vh-76px)] py-8 sm:py-12 lg:py-16">
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* LEFT COLUMN — Intro, CTAs, Socials, 3 Stat Cards */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-text3 mb-3">
              Hello
            </span>

            <h1 className="font-sans text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-text leading-[1.08] mb-2.5 select-text">
              I&apos;m {SITE.name}
            </h1>

            <HeroRoleTypewriter />

            <p className="font-sans text-text2 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-7">
              A passionate Computer Science student who loves turning ideas into
              reliable code. Skilled in full-stack web development and
              algorithmic problem solving — always curious, always building.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-6">
              <Button asChild variant="brand">
                <Link href="/contact">Hire me</Link>
              </Button>
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
              <Link
                href={SITE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg border border-border bg-bg flex items-center justify-center text-text2 hover:border-brand/60 hover:text-brand hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors duration-200"
              >
                <GithubIcon size={17} />
              </Link>
              <Link
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg border border-border bg-bg flex items-center justify-center text-text2 hover:border-brand/60 hover:text-brand hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors duration-200"
              >
                <LinkedinIcon size={17} />
              </Link>
              <Link
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg border border-border bg-bg flex items-center justify-center text-text2 hover:border-brand/60 hover:text-brand hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors duration-200"
              >
                <FacebookIcon size={17} />
              </Link>
            </div>

            {/* 3 Mini Stat Cards — count-up number only */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-md mx-auto lg:mx-0">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card px-2 sm:px-4 py-3 sm:py-3.5 text-center cursor-default"
                >
                  <div className="font-sans font-bold text-lg sm:text-2xl text-brand leading-tight">
                    <StatCounter value={stat.value} />
                  </div>
                  <div className="font-sans text-[10px] sm:text-xs text-text2 mt-1 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN — Developer IDE / Window Portrait Card */}
          <div className="relative w-full h-full flex items-center justify-center px-2 sm:px-0">
            <div className="relative w-full max-w-[290px] sm:max-w-[335px] lg:max-w-[365px]">
              {/* Offset lime-accent frame */}
              <div
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border border-brand/35 bg-brand-surface/15 dark:bg-brand/5 pointer-events-none"
                aria-hidden="true"
              />

              {/* Main IDE Window */}
              <div className="relative rounded-2xl border border-border bg-bg overflow-hidden shadow-md">
                {/* Window Top Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-border" />
                    <span className="w-2.5 h-2.5 rounded-full bg-border" />
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-surface" />
                  </div>
                  <span className="font-mono text-[11px] text-text3">
                    profile
                  </span>
                </div>

                {/* Portrait Area */}
                <div className="relative w-full aspect-[4/4.3] bg-surface2 overflow-hidden">
                  <Image
                    src="/images/profile/najmul.png"
                    alt={`Portrait of ${SITE.name}`}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 640px) 290px, (max-width: 1024px) 335px, 365px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/20 to-transparent pointer-events-none" />

                  {/* Floating Availability Pill */}
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-lg border border-border bg-bg/90 backdrop-blur-md px-3 py-1.5 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-brand-surface animate-pulse" />
                    <span className="font-mono text-[11px] text-text font-medium">
                      Available for work
                    </span>
                  </div>
                </div>

                {/* IDE Status Bar Footer */}
                <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-surface font-mono text-[10px] text-text3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-brand font-medium">● main</span>
                    <span>Next.js · TS</span>
                  </div>
                  <span>UTF-8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT BLOCK */}
      <div id="about" className="py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
          {/* LEFT — Watermark heading */}
          <RevealOnScroll
            delay={0.1}
            className="flex justify-center shrink-0"
          >
            <WatermarkHeading watermark="ABOUT" heading="About me" />
          </RevealOnScroll>

          {/* RIGHT — Bio content */}
          <div className="w-full max-w-xl text-center lg:text-left">
            <div>
              <p className="font-sans text-text2 text-sm sm:text-base leading-[1.8] mb-5 max-w-2xl">
                Hi, I&apos;m{" "}
                <span className="font-semibold text-text">Najmul Huda</span> — a
                Computer Science student from Netrokona University, Bangladesh with a deep
                interest in{" "}
                <span className="font-semibold text-brand">
                  software development and problem-solving
                </span>
                . I enjoy building projects that mix creativity with logic, from
                web apps to algorithmic challenges.
              </p>

              <p className="font-sans text-text2 text-sm sm:text-base leading-[1.8] mb-8 max-w-2xl">
                Over the past few years, I&apos;ve worked on academic and
                personal projects including full-stack MERN applications,{" "}
                <span className="font-semibold text-text">Web Development</span>
                , and modern responsive interfaces. I bring a{" "}
                <span className="font-semibold text-text">
                  competitive programming
                </span>{" "}
                mindset (1× ICPC Regional, 3× IUPC) to every product I build.
                Always curious, always learning — that&apos;s how I roll.
              </p>
            </div>

            {/* Skill pills */}
            <StaggerContainer
              className="flex gap-2 flex-wrap justify-center lg:justify-start mb-8"
              staggerDelay={0.05}
            >
              {ABOUT_SKILLS.map((skill) => (
                <StaggerItem key={skill}>
                  <span className="inline-block font-mono text-xs px-3 py-1.5 rounded-md border border-border bg-bg text-text2 hover:-translate-y-0.5 hover:border-brand hover:text-brand hover:bg-brand-surface/10 transition-all duration-200 cursor-default">
                    {skill}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* CTA Buttons */}
            <RevealOnScroll delay={0.2}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <ResumeButton
                  resumeUrl={SITE.resumeUrl}
                  label="Download Resume"
                  buttonVariant="brand"
                />

                <Button asChild variant="brand-outline">
                  <Link href="/contact">Contact</Link>
                </Button>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
