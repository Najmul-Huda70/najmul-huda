"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Phone } from "lucide-react";
import toast from "react-hot-toast";
import { SITE } from "@/lib/site-config";
import { GmailIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

interface ContactChannel {
  id: "email" | "phone" | "whatsapp";
  label: string;
  value: string;
  description: string;
  href: string;
  cta: string;
  external?: boolean;
}

const DIRECT_CHANNELS: ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: SITE.email,
    description: "Best for project inquiries, freelance work, and collaborations.",
    href: `mailto:${SITE.email}`,
    cta: "Send an email",
  },
  {
    id: "phone",
    label: "Phone",
    value: SITE.phone,
    description: "Available for quick calls and direct project discussions.",
    href: `tel:${SITE.phone.replace(/[^+\d]/g, "")}`,
    cta: "Call directly",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: SITE.phone,
    description: "Fastest way to reach me for real-time messaging.",
    href: `https://wa.me/${SITE.whatsapp}?text=Hi%20Najmul!`,
    cta: "Chat on WhatsApp",
    external: true,
  },
];

function ChannelBadge({ id }: { id: ContactChannel["id"] }) {
  if (id === "email") {
    return (
      <span className="w-10 h-10 rounded-lg bg-white border border-border/60 flex items-center justify-center shadow-sm">
        <GmailIcon size={20} />
      </span>
    );
  }
  if (id === "whatsapp") {
    return (
      <span className="w-10 h-10 rounded-lg bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366]">
        <WhatsAppIcon size={20} />
      </span>
    );
  }
  return (
    <span className="w-10 h-10 rounded-lg bg-[#0EA5E9] flex items-center justify-center text-white shadow-sm">
      <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
    </span>
  );
}

export default function DirectContactCards() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (id: string, label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      toast.success(`${label} copied`);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      toast.error(`Failed to copy ${label.toLowerCase()}`);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {DIRECT_CHANNELS.map((channel) => {
        const isCopied = copiedId === channel.id;

        return (
          <div
            key={channel.id}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 lg:p-6 hover:bg-bg hover:border-brand/40 transition-all duration-200"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <ChannelBadge id={channel.id} />

                <Link
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  aria-label={channel.cta}
                  className="w-8 h-8 rounded-full border border-border bg-surface2 text-text2 flex items-center justify-center group-hover:bg-brand-surface group-hover:border-brand-surface group-hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-all duration-200"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-brand font-medium mb-1.5">
                {channel.label}
              </p>

              {/* Selectable 1-line value + click-to-copy button */}
              <div className="flex items-center justify-between gap-2 mb-2.5 min-w-0">
                <span className="font-sans text-[13.5px] sm:text-sm font-semibold text-text whitespace-nowrap truncate select-text">
                  {channel.value}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(channel.id, channel.label, channel.value)
                  }
                  aria-label={
                    isCopied
                      ? `${channel.label} copied`
                      : `Copy ${channel.label}`
                  }
                  title={`Copy ${channel.label}`}
                  className="w-6 h-6 rounded-md border border-border bg-bg flex items-center justify-center text-text2 hover:text-brand hover:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors shrink-0"
                >
                  {isCopied ? (
                    <Check
                      className="w-3 h-3 text-brand"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="w-3 h-3" aria-hidden="true" />
                  )}
                </button>
              </div>

              <p className="font-sans text-sm text-text2 leading-relaxed mb-6">
                {channel.description}
              </p>
            </div>

            <Link
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="pt-4 border-t border-border font-mono text-xs text-text2 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm transition-colors inline-flex items-center justify-between"
            >
              <span>{channel.cta}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
