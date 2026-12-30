import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { ResumeDownloadButton } from "@/components/resume/ResumeDownloadButton";
import { HeroPortrait } from "@/components/sections/hero-portrait";

const metricKeys = ["experience", "projects", "companies"] as const;

export async function HeroSection() {
  const t = await getTranslations("hero");
  const headlineLines = t.raw("headlineLines") as Array<{
    text: string;
    emphasis: boolean;
  }>;

  return (
    <section className="px-5 pb-14 pt-28 sm:px-6 md:pt-36 lg:flex lg:min-h-[min(100svh,60rem)] lg:items-center lg:px-8 lg:pb-20">
      <div className="container-max grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div className="rise min-w-0">
          <p className="text-[0.9375rem] text-muted-foreground">
            <span className="font-semibold text-foreground">{siteConfig.name}</span>
            <span className="mt-0.5 block sm:mt-0 sm:inline sm:before:mx-2 sm:before:content-['/']">
              {t("greeting")}
            </span>
          </p>

          <h1 className="hero-display mt-5">
            {headlineLines.map((line) => (
              <span
                key={line.text}
                className={`block ${line.emphasis ? "text-accent-text" : ""}`}
              >
                {line.text}{" "}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed">
            {t("subheadline")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects" className="btn btn-primary">
              {t("cta.viewProjects")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <ResumeDownloadButton
              label={t("cta.downloadResume")}
              className="btn btn-secondary"
            />
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
            {metricKeys.map((key) => (
              <div key={key} className="flex flex-col-reverse justify-end">
                <dt className="section-label mt-1">{t(`metrics.${key}.label`)}</dt>
                <dd className="text-2xl font-bold tracking-tight md:text-3xl">
                  {t(`metrics.${key}.value`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise [animation-delay:120ms]">
          <HeroPortrait alt={siteConfig.name} />
        </div>
      </div>
    </section>
  );
}
