"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const spring = { type: "spring" as const, damping: 22, stiffness: 280 };

type ResumeDownloadButtonProps = {
  label: string;
  className?: string;
  showIcon?: boolean;
};

type ResumeOption = {
  key: "en" | "vi";
  title: string;
  path: string;
  previewPath: string;
  fileName: string;
};

export function ResumeDownloadButton({
  label,
  className = "",
  showIcon = true,
}: ResumeDownloadButtonProps) {
  const t = useTranslations("resume");
  const locale = useLocale();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  const options: ResumeOption[] = [
    {
      key: "en",
      title: t("english"),
      path: siteConfig.resumes.en.path,
      previewPath: siteConfig.resumes.en.previewPath,
      fileName: siteConfig.resumes.en.fileName,
    },
    {
      key: "vi",
      title: t("vietnamese"),
      path: siteConfig.resumes.vi.path,
      previewPath: siteConfig.resumes.vi.previewPath,
      fileName: siteConfig.resumes.vi.fileName,
    },
  ];

  const orderedOptions =
    locale === "vi" ? [...options].reverse() : options;

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;

      // Keep keyboard focus inside the dialog
      const buttons = dialogRef.current?.querySelectorAll("button");
      if (!buttons?.length) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      const edge = event.shiftKey ? first : last;
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };

    const trigger = triggerRef.current;
    dialogRef.current?.querySelector("button")?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus({ preventScroll: true });
    };
  }, [close, open]);

  const downloadPdf = useCallback((option: ResumeOption) => {
    const anchor = document.createElement("a");
    anchor.href = option.path;
    anchor.download = option.fileName;
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }, []);

  const handleSelect = (option: ResumeOption) => {
    downloadPdf(option);
    if (!isMobile) {
      window.open(option.previewPath, "_blank", "noopener,noreferrer");
    }
    close();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        {showIcon ? <Download className="size-4" aria-hidden /> : null}
        {label}
      </button>

      {/* Portalled: a transformed ancestor would trap position: fixed */}
      {mounted && createPortal(
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="presentation"
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              tabIndex={-1}
              aria-hidden
              onClick={close}
            />

            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={spring}
              className="relative z-10 max-h-full w-full max-w-md overflow-y-auto border border-white/10 bg-card p-5 shadow-2xl shadow-black/50 sm:p-8"
            >
              <button
                type="button"
                onClick={close}
                className="absolute right-2 top-2 flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                aria-label={t("close")}
              >
                <X className="size-4" />
              </button>

              <h2
                id={titleId}
                className="pr-10 text-xl font-semibold tracking-tight text-foreground"
              >
                {t("title")}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("subtitle")}</p>

              <div className="mt-6 flex flex-col gap-3">
                {orderedOptions.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => handleSelect(option)}
                    className="group flex items-center gap-4 border border-white/10 bg-white/[0.02] px-4 py-4 text-left transition-all duration-300 hover:border-accent/40 hover:bg-accent/5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center border border-white/10 bg-white/[0.03] transition-colors group-hover:border-accent/30 group-hover:text-accent">
                      <FileText className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-foreground">
                        {option.title}
                      </span>
                    </span>
                    <span className="text-sm text-muted-foreground transition-colors group-hover:text-accent-text">
                      {t("download")}
                    </span>
                  </button>
                ))}
              </div>

              <p className="section-label mt-5">
                {isMobile ? t("hintMobile") : t("hint")}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>,
      document.body
      )}
    </>
  );
}
