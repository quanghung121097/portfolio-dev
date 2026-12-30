"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { routing, type Locale } from "@/i18n/routing";

const navItems = [
  { key: "projects", href: "/projects" },
  { key: "experience", href: "/#experience" },
  { key: "about", href: "/#about" },
  { key: "contact", href: "/#contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const tLang = useTranslations("language");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on Escape or a tap outside the header
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  const switchLocale = (newLocale: Locale) => {
    setMobileOpen(false);
    router.replace(pathname, { locale: newLocale });
  };

  const languageSwitch = (
    <div role="group" aria-label={tLang("switch")} className="flex border border-white/15">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => switchLocale(loc)}
          aria-pressed={loc === locale}
          aria-label={tLang(loc)}
          className={cn(
            "min-h-11 min-w-11 flex-1 px-3 text-sm font-medium transition-colors lg:min-h-9",
            loc === locale
              ? "bg-white/12 text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b px-5 transition-colors duration-300 sm:px-6 lg:px-8",
        scrolled || mobileOpen ? "glass border-white/10" : "border-transparent"
      )}
    >
      <nav className="container-max flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex min-h-11 items-center whitespace-nowrap font-semibold tracking-tight"
        >
          {siteConfig.name}
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="animated-underline whitespace-nowrap py-2 text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
            >
              {t(item.key)}
            </Link>
          ))}
          {languageSwitch}
        </div>

        <button
          type="button"
          className="-mr-3 flex size-11 items-center justify-center lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? t("menuClose") : t("menuOpen")}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <div className="container-max flex max-h-[calc(100svh-4rem)] flex-col overflow-y-auto pb-6">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-t border-white/10 py-4 text-lg font-medium"
                >
                  {t(item.key)}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-5">{languageSwitch}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
