import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { WatermarkHeading } from "@/components/ui/watermark-heading";
import { FacebookIcon, LinkedinIcon } from "@/components/shared/SocialIcons";
import DirectContactCards from "@/components/pages/contact/DirectContactCards";
import ResumeButton from "@/components/shared/ResumeModal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Najmul Huda via email, phone, WhatsApp, Facebook, or LinkedIn.",
};

const SOCIAL_CHANNELS = [
  {
    label: "Facebook",
    handle: "/najmul.fb",
    description: "Connect and follow updates on Facebook.",
    href: SITE.social.facebook,
    cta: "Connect on Facebook",
    icon: "facebook" as const,
  },
  {
    label: "LinkedIn",
    handle: `/in/${SITE.social.linkedin.split("/").pop()}`,
    description: "Connect professionally for internships, roles, and networking.",
    href: SITE.social.linkedin,
    cta: "Connect on LinkedIn",
    icon: "linkedin" as const,
  },
];

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 space-y-12 sm:space-y-14">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto">
        <div className="mb-4">
          <WatermarkHeading watermark="CONTACT" heading="Get in touch" as="h1" />
        </div>

        <p className="font-sans text-text2 text-sm sm:text-base leading-relaxed mb-6">
          Have a project in mind, looking for a full-stack developer, or just
          want to connect? Reach out directly via email, phone, WhatsApp, or
          social platforms below.
        </p>

        <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 font-mono text-[11px] tracking-[0.1em] uppercase text-text">
          <span
            className="w-2 h-2 rounded-full bg-brand-surface animate-pulse"
            aria-hidden="true"
          />
          <span>Available for work</span>
        </div>
      </section>

      {/* Direct Contact: Email, Phone, WhatsApp */}
      <section aria-label="Direct contact channels">
        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-7 bg-brand" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-text2">
            Direct Contact
          </span>
        </div>

        <DirectContactCards />
      </section>

      {/* Social Connect: Facebook & LinkedIn */}
      <section aria-label="Social platforms">
        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-7 bg-brand" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-text2">
            Connect on Socials
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SOCIAL_CHANNELS.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:border-brand/40 hover:bg-surface2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-11 h-11 rounded-xl border border-border bg-surface2 flex items-center justify-center shrink-0 text-text2 transition-colors duration-200 group-hover:text-brand group-hover:border-brand/40">
                  {social.icon === "facebook" ? (
                    <FacebookIcon size={22} />
                  ) : (
                    <LinkedinIcon size={20} />
                  )}
                </span>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-sans text-base font-semibold text-text">
                      {social.label}
                    </h2>
                    <span className="font-mono text-xs text-text3 truncate">
                      {social.handle}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-text2 mt-0.5 truncate">
                    {social.description}
                  </p>
                </div>
              </div>

              <span className="w-8 h-8 rounded-full border border-border bg-surface2 text-text2 flex items-center justify-center group-hover:bg-brand-surface group-hover:border-brand-surface group-hover:text-black transition-all duration-200 shrink-0">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section aria-label="Direct action">
        <div className="rounded-2xl bg-brand-surface text-black p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-black mb-1.5">
              Prefer a direct conversation?
            </h2>
            <p className="font-sans text-sm sm:text-base text-black/75">
              Drop an email anytime, message on WhatsApp, or grab my resume.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button asChild variant="dark" size="lg">
              <Link href={`mailto:${SITE.email}`}>
                <span>Email Me</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
            <ResumeButton
              resumeUrl={SITE.resumeUrl}
              label="Download Resume"
              className="inline-flex items-center justify-center rounded-lg border border-black/25 bg-black/5 text-black px-6 py-3 text-sm font-medium hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-colors"
            />
          </div>
        </div>
      </section>
    </div>
  );
}