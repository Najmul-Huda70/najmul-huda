"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { CertificateItem } from "@/models/types";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Award, CheckCircle2, Code2, Trophy } from "lucide-react";

interface ContestBannerTheme {
  shortTitle: string;
  subtitle: string;
  background: string;
  glow: string;
  accentText: string;
  badgeClass: string;
}

const CONTEST_BANNER_THEMES: Record<string, ContestBannerTheme> = {
  "icpc-dhaka-regional-2025": {
    shortTitle: "ICPC DHAKA '25",
    subtitle: "ASIA DHAKA REGIONAL",
    background: "linear-gradient(135deg, #0b132b 0%, #1e1b4b 52%, #0c4a6e 100%)",
    glow: "radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.28), transparent 60%)",
    accentText: "text-sky-300",
    badgeClass: "border-sky-400/40 bg-sky-400/15 text-sky-200",
  },
  "cuet-iupc-2025": {
    shortTitle: "CUET IUPC '25",
    subtitle: "CSE FEST • CUET",
    background: "linear-gradient(135deg, #042f2e 0%, #064e3b 52%, #14532d 100%)",
    glow: "radial-gradient(circle at 80% 20%, rgba(52, 211, 153, 0.28), transparent 60%)",
    accentText: "text-emerald-300",
    badgeClass: "border-emerald-400/40 bg-emerald-400/15 text-emerald-200",
  },
  "nsu-iupc-2026": {
    shortTitle: "NSU IUPC '26",
    subtitle: "NORTH SOUTH UNIVERSITY",
    background: "linear-gradient(135deg, #1e1b4b 0%, #4c1d95 52%, #701a75 100%)",
    glow: "radial-gradient(circle at 80% 20%, rgba(192, 132, 252, 0.3), transparent 60%)",
    accentText: "text-purple-300",
    badgeClass: "border-purple-400/40 bg-purple-400/15 text-purple-200",
  },
  "iut-iupc-2026": {
    shortTitle: "IUT IUPC '26",
    subtitle: "12TH ICT FEST • IUT",
    background: "linear-gradient(135deg, #271509 0%, #78350f 52%, #451a03 100%)",
    glow: "radial-gradient(circle at 80% 20%, rgba(251, 191, 36, 0.28), transparent 60%)",
    accentText: "text-amber-300",
    badgeClass: "border-amber-400/40 bg-amber-400/15 text-amber-200",
  },
};

const DEFAULT_BANNER_THEME: ContestBannerTheme = {
  shortTitle: "PROGRAMMING CONTEST",
  subtitle: "COMPETITIVE PROGRAMMING",
  background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
  glow: "radial-gradient(circle at 80% 20%, rgba(184, 242, 57, 0.22), transparent 60%)",
  accentText: "text-[#b8f239]",
  badgeClass: "border-[#b8f239]/35 bg-[#b8f239]/10 text-[#b8f239]",
};

const CertificateModal = dynamic(
  () => import("@/components/shared/CertificateModal"),
  { ssr: false }
);

export default function CertificatesSection({
  items,
}: {
  items: CertificateItem[];
}) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );

  if (!items || items.length === 0) {
    return (
      <EmptyState
        badge="[ UPCOMING CERTIFICATES ]"
        title="Upcoming Certificates & Credentials"
        description="Professional certifications and course completions are currently being uploaded. Check back soon!"
      />
    );
  }

  const sortedItems = [...items].sort((a, b) => {
    if (a.order !== undefined && b.order !== undefined && a.order !== b.order) {
      return a.order - b.order;
    }
    return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime();
  });

  return (
    <>
      <div className="py-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItems.map((item, index) => {
            const targetPdf = item.pdfUrl || item.image;

            return (
              <article
                key={item._id || index}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:border-brand/45 transition-colors duration-200"
              >
                {/* Top Front Cover (Coded Contest Stats Banner or Image) */}
                <div className="relative aspect-[16/9] w-full bg-surface2 border-b border-border overflow-hidden">
                  {item.contestStats ? (
                    (() => {
                      const theme =
                        (item._id && CONTEST_BANNER_THEMES[item._id]) ||
                        DEFAULT_BANNER_THEME;

                      return (
                        <div
                          className="relative w-full h-full text-white p-4 sm:p-5 flex flex-col justify-between overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          style={{ background: theme.background }}
                        >
                          {/* Accent radial glow */}
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{ background: theme.glow }}
                            aria-hidden="true"
                          />

                          {/* Subtle dot grid */}
                          <div
                            className="absolute inset-0 opacity-20 pointer-events-none"
                            style={{
                              backgroundImage:
                                "radial-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1px)",
                              backgroundSize: "16px 16px",
                            }}
                            aria-hidden="true"
                          />

                          {/* Watermark code icon */}
                          <Code2
                            className="absolute -right-3 top-1/2 -translate-y-1/2 w-24 h-24 text-white/[0.05] pointer-events-none"
                            aria-hidden="true"
                          />

                          {/* Top Row: Team Badge & Year */}
                          <div className="relative z-10 flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-md border backdrop-blur-sm ${theme.badgeClass}`}
                            >
                              <Trophy className="w-3 h-3" aria-hidden="true" />
                              <span>{item.contestStats.team}</span>
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-white/75">
                              {item.issueDate}
                            </span>
                          </div>

                          {/* Centerpiece: Bold Contest Display Title */}
                          <div className="relative z-10 my-auto py-1 text-center">
                            <div className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-sm">
                              {theme.shortTitle}
                            </div>
                            <div
                              className={`font-mono text-[10px] uppercase tracking-[0.18em] mt-0.5 ${theme.accentText}`}
                            >
                              {theme.subtitle}
                            </div>
                          </div>

                          {/* Bottom Row: Frosted Problems Solved Bar */}
                          <div className="relative z-10">
                            <div className="rounded-xl border border-white/15 bg-black/40 backdrop-blur-md px-3.5 py-2 flex items-center justify-between gap-3">
                              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-white/75">
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 ${theme.accentText}`}
                                  aria-hidden="true"
                                />
                                <span>Problems Solved</span>
                              </div>
                              <div
                                className={`font-sans text-base sm:text-lg font-bold ${theme.accentText}`}
                              >
                                {item.contestStats.solved}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  ) : item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand">
                      <Award
                        className="w-12 h-12 opacity-60"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-sans text-base sm:text-lg font-bold tracking-tight text-text leading-snug mb-2">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between gap-3 font-sans text-xs text-text2 mb-5">
                    <span
                      title={item.issuer}
                      className="min-w-0 truncate font-medium uppercase tracking-wide"
                    >
                      {item.issuer}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-text3">
                      {item.issueDate}
                    </span>
                  </div>

                  {targetPdf && (
                    <div className="mt-auto">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setSelectedCert(item)}
                        className="w-full border-brand/50 hover:border-brand hover:bg-brand-surface/10"
                      >
                        View Certificate
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedCert && (selectedCert.pdfUrl || selectedCert.image) && (
        <CertificateModal
          open={Boolean(selectedCert)}
          onClose={() => setSelectedCert(null)}
          title={selectedCert.title}
          issuer={selectedCert.issuer}
          pdfUrl={(selectedCert.pdfUrl || selectedCert.image)!}
          credentialId={selectedCert.credentialId}
        />
      )}
    </>
  );
}
