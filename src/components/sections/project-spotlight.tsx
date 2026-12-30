import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { SPOTLIGHT_PROJECT_KEY, spotlightStoreUrls } from "@/config/projects";
import { FadeIn } from "@/components/motion";

export async function ProjectSpotlight({
  headingLevel: Heading,
}: {
  headingLevel: "h2" | "h3";
}) {
  const t = await getTranslations("projects");
  const item = `items.${SPOTLIGHT_PROJECT_KEY}` as const;
  const tech = t.raw(`${item}.tech`) as string[];
  const highlights = t.raw(`${item}.highlights`) as string[];
  const surfaces = t.raw("spotlight.surfaceItems") as string[];
  const integrations = t.raw("spotlight.integrationItems") as string[];

  return (
    <FadeIn className="mb-10 md:mb-14">
      <article className="border border-white/10 bg-card">
        <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="p-5 sm:p-8 lg:p-10">
            <p className="text-sm font-semibold text-accent-text">{t("spotlight.label")}</p>
            <Heading className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              {t(`${item}.name`)}
            </Heading>
            <p className="section-label mt-3">
              {t(`${item}.role`)}, {t(`${item}.period`)}
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-foreground/85">
              {t(`${item}.description`)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {(["appStore", "googlePlay"] as const).map((store) => (
                <a
                  key={store}
                  href={spotlightStoreUrls[store]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary flex-1 whitespace-nowrap !px-3 sm:flex-none sm:!px-5"
                >
                  {t(`spotlight.${store}`)}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {/* How the system fits together */}
          <dl className="flex flex-col justify-center border-t border-white/10 bg-background/45 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <SystemLayer label={t("spotlight.surfaces")}>
              <ul className="grid gap-2 sm:grid-cols-2">
                {surfaces.map((name) => (
                  <li key={name} className="flex items-center border border-white/12 bg-card px-3 py-2.5 text-sm leading-snug">
                    {name}
                  </li>
                ))}
              </ul>
            </SystemLayer>
            <Connector />
            <SystemLayer label={t("spotlight.core")}>
              <p className="bg-accent px-3 py-3 text-sm font-semibold text-background">
                {t("spotlight.coreItem")}
              </p>
            </SystemLayer>
            <Connector />
            <SystemLayer label={t("spotlight.integrations")}>
              <ul className="flex flex-wrap gap-2">
                {integrations.map((name) => (
                  <li key={name} className="flex-1 whitespace-nowrap border border-dashed border-white/20 px-3 py-2.5 text-center text-sm">
                    {name}
                  </li>
                ))}
              </ul>
            </SystemLayer>
          </dl>
        </div>

        <div className="border-t border-white/10 p-5 sm:p-8 lg:p-10">
          <p className="font-semibold">{t("spotlight.contributions")}</p>
          <ul className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                <span className="mt-[0.6em] size-1.5 shrink-0 bg-accent" aria-hidden />
                {highlight}
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-2">
            {tech.map((name) => (
              <li key={name} className="tag">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </FadeIn>
  );
}

function SystemLayer({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="section-label mb-2">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Connector() {
  return <div aria-hidden className="mx-auto my-3 h-5 w-px bg-white/25" />;
}
