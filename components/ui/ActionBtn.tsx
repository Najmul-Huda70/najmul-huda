"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button, type ButtonProps } from "./button";

interface AdminLinkBtnProps {
  href: string;
  label: string;
  variant?: "underline" | "pill";
}

export function AdminLinkBtn({
  href,
  label,
  variant = "underline",
}: AdminLinkBtnProps) {
  if (variant === "pill") {
    return (
      <Link
        href={href}
        className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--btn-text)] font-semibold bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] px-4 py-2 rounded-full transition-all border border-border"
      >
        <motion.span
          initial={{ rotate: 0 }}
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.2 }}
          className="text-sm leading-none"
        >
          +
        </motion.span>
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-mono text-[13px] tracking-[0.5px] text-text"
    >
      <span className="font-semibold">+</span>
      <span className="border-b border-border group-hover:border-text transition-colors">
        {label}
      </span>
    </Link>
  );
}

export function ActionBtn({
  children,
  variant = "default",
  ...props
}: ButtonProps) {
  return (
    <Button variant={variant} {...props}>
      {children}
    </Button>
  );
}
