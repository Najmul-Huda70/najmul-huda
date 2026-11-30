"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Button, type ButtonProps } from "@/components/ui/button";

const ResumeModalDialog = dynamic(() => import("./ResumeModalDialog"), {
  ssr: false,
});

export default function ResumeButton({
  resumeUrl,
  className,
  label = "Résumé ↗",
  buttonVariant,
  buttonSize,
}: {
  resumeUrl: string;
  className?: string;
  label?: string;
  buttonVariant?: ButtonProps["variant"];
  buttonSize?: ButtonProps["size"];
}) {
  const [open, setOpen] = useState(false);

  // Close on Escape, lock body scroll while open
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {buttonVariant ? (
        <Button
          type="button"
          variant={buttonVariant}
          size={buttonSize || "default"}
          onClick={() => setOpen(true)}
          className={className}
        >
          {label}
        </Button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={
            className ||
            "px-6 py-3 rounded-full text-sm font-medium border border-border text-text hover:border-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors"
          }
        >
          {label}
        </button>
      )}

      {open && (
        <ResumeModalDialog
          open={open}
          onClose={() => setOpen(false)}
          resumeUrl={resumeUrl}
        />
      )}
    </>
  );
}
