import { getTranslations } from "next-intl/server";
import { Mail, Phone, Github, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ResumeDownloadButton } from "@/components/resume/ResumeDownloadButton";
import { FadeIn } from "@/components/motion";

const { contact } = siteConfig;

const contactItems = [
  { key: "email", icon: Mail, href: `mailto:${contact.email}`, value: contact.email },
  { key: "phone", icon: Phone, href: `tel:${contact.phone.replace(/\s/g, "")}`, value: contact.phoneDisplay },
  { key: "github", icon: Github, href: contact.github, value: contact.github.replace("https://", "") },
  { key: "location", icon: MapPin, href: undefined, value: undefined },
] as const;

export async function ContactSection() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className="section-padding border-t border-white/6">
      <FadeIn className="container-max grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <h2 className="hero-display">{t("headline")}</h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{t("subtitle")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${contact.email}`} className="btn btn-primary">
              <Mail className="size-4" aria-hidden />
              {t("cta")}
            </a>
            <ResumeDownloadButton label={t("downloadResume")} className="btn btn-secondary" />
          </div>
        </div>

        <dl className="border-b border-white/10">
          {contactItems.map(({ key, icon: Icon, href, value }) => (
            <div key={key} className="border-t border-white/10 py-3 sm:flex sm:min-h-14 sm:items-center sm:gap-4 sm:py-0">
              <dt className="flex w-28 shrink-0 items-center gap-2.5 text-sm text-muted-foreground">
                <Icon className="size-4" aria-hidden />
                {t(key)}
              </dt>
              <dd className="min-w-0 text-[0.9375rem] [overflow-wrap:anywhere]">
                {href ? (
                  <a
                    href={href}
                    target={key === "github" ? "_blank" : undefined}
                    rel={key === "github" ? "noopener noreferrer" : undefined}
                    className="block py-2.5 underline sm:py-3 decoration-white/25 underline-offset-4 transition-colors hover:text-accent-text hover:decoration-current"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="block py-2.5 sm:py-3">{t("locationValue")}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </FadeIn>
    </section>
  );
}
