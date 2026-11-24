import { SITE } from "@/lib/site-config";
import Link from "next/link";
import RevealSection from "@/components/shared/RevealSection";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const CONTACT_CARDS = [
  {
    label: "EMAIL",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    cta: "Write to me ↗",
  },
  {
    label: "GITHUB",
    value: `/${SITE.social.github.split("/").pop()}`,
    href: SITE.social.github,
    cta: "View code ↗",
  },
  {
    label: "LINKEDIN",
    value: `/in/${SITE.social.linkedin.split("/").pop()}`,
    href: SITE.social.linkedin,
    cta: "Connect ↗",
  },
];

export default function ContactSection() {
  return (
    <RevealSection
      id="contact"
      className="py-14 sm:py-20 text-center"
    >
      <h2 className="font-serif italic text-[clamp(28px,5.5vw,54px)] leading-[1.2] mb-6 sm:mb-9 px-2">
        Let&apos;s build something
        <br className="hidden sm:block" /> that lasts.
      </h2>

      <div className="inline-flex items-center gap-2 sm:gap-2.5 border border-border rounded-full px-4 sm:px-5.5 py-2 sm:py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[1px] text-text mb-8 sm:mb-12 max-w-[92%] sm:max-w-none text-left sm:text-center bg-card">
        <span className="w-1.5 h-1.5 rounded-full bg-text shrink-0" />
        <span className="leading-snug">
          AVAILABLE FOR INTERNSHIPS &amp; FREELANCE WORK
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-8 sm:mb-10 text-left">
        {CONTACT_CARDS.map((card) => (
          <Card
            key={card.label}
            className="p-5 sm:p-5.5 hover:border-text transition-all duration-200 hover:-translate-y-1"
          >
            <div className="font-mono text-[10px] tracking-[1.5px] text-muted mb-2 sm:mb-2.5">
              {card.label}
            </div>
            <CardTitle className="text-[14px] sm:text-[15px] text-text mb-3 sm:mb-3.5 break-words font-medium">
              {card.value}
            </CardTitle>
            <Link
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="text-[13px] text-muted hover:text-text transition-colors inline-block font-mono"
            >
              {card.cta}
            </Link>
          </Card>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-3.5 items-center">
        <Button asChild size="lg" className="w-full sm:w-auto">
          <Link href={`mailto:${SITE.email}`}>Start a conversation</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
          <Link href={SITE.resumeUrl} target="_blank" rel="noreferrer">
            Download résumé
          </Link>
        </Button>
      </div>
    </RevealSection>
  );
}
