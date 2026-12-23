"use client";

import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";

const address = () => [...atob("bW9jLmtvb2x0dW9Ac2V1Z2lyZG9yX3B2X29hb2o=")].reverse().join("");

export function EmailButton({ className, children, copied }: { className?: string; children: ReactNode; copied: ReactNode }) {
  const t = useTranslations("Contact");
  const [done, setDone] = useState(false);

  async function open() {
    const email = address();
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 3000);
    } catch {
      setDone(false);
    }
    location.href = `mailto:${email}?subject=${encodeURIComponent(t("emailSubject"))}`;
  }

  return <button type="button" onClick={open} className={className}>{done ? copied : children}<span className="sr-only" aria-live="polite">{done ? t("emailCopied") : ""}</span></button>;
}
