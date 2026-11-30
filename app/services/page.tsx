import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site-config";
import { WatermarkHeading } from "@/components/ui/watermark-heading";
import ResumeButton from "@/components/shared/ResumeModal";
import ServiceCardsSection from "@/components/pages/services/ServiceCardsSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-Stack Web Development, Frontend & UI Engineering, and Backend, API & Core Web Vitals Optimization by Najmul Huda.",
};

export default function ServicesPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 space-y-16 sm:space-y-24">
      {/* First Section: Why Hire Me? / Let's Work Together */}
      <section aria-label="Services overview">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
          {/* LEFT — Watermark heading */}
          <div className="flex justify-center shrink-0">
            <WatermarkHeading
              watermark="SERVICES"
              heading="Why Hire Me?"
              as="h1"
            />
          </div>

          {/* RIGHT — Let's Work Together Card */}
          <div className="w-full max-w-lg rounded-2xl border border-brand/50 bg-card p-6 sm:p-8 text-center shadow-sm">
            <h2 className="font-sans text-2xl sm:text-[26px] font-bold tracking-tight text-text mb-2.5">
              Let&apos;s Work Together
            </h2>
            <p className="font-sans text-sm text-text2 leading-relaxed max-w-md mx-auto mb-6">
              I&apos;m ready to bring your ideas to life with clean, efficient
              code and modern design principles.
            </p>

            {/* 3 Mini Stat Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
              {[
                { value: "1+", label: "Years Experience" },
                { value: "20+", label: "Projects" },
                { value: "100%", label: "Satisfaction" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-bg px-1.5 sm:px-2.5 py-3 sm:py-3.5 text-center"
                >
                  <div className="font-sans font-bold text-base sm:text-xl text-brand leading-tight">
                    {stat.value}
                  </div>
                  <div className="font-sans text-[10px] sm:text-xs text-text2 mt-1 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Stacked Action Buttons */}
            <div className="flex flex-col gap-3">
              <ResumeButton
                resumeUrl={SITE.resumeUrl}
                label="Download Resume"
                buttonVariant="brand"
                buttonSize="lg"
                className="w-full"
              />

              <Button asChild variant="outline" size="lg" className="w-full">
                <Link href="/contact">Contact Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Card Services Grid with Details Modal */}
      <section
        id="services-grid"
        aria-label="Service offerings"
        className="scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-text2">
            The Services
          </span>
          <span className="font-mono text-xs text-text3">
            03 core disciplines. Production-ready delivery.
          </span>
        </div>

        <ServiceCardsSection />
      </section>
    </div>
  );
}
