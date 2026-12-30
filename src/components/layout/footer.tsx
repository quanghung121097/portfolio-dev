import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { Github } from "lucide-react";

export async function Footer() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/6 px-5 py-8 sm:px-6 lg:px-8">
      <div className="container-max flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold">{siteConfig.name}</p>
          <p className="section-label mt-1">
            © {year}. {t("rights")} <span className="block sm:inline">{t("builtWith")}</span>
          </p>
        </div>
        <a
          href={siteConfig.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex size-11 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          aria-label="GitHub"
        >
          <Github className="size-5" />
        </a>
      </div>
    </footer>
  );
}
