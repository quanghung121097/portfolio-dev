import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { projectUrls, type ProjectKey } from "@/config/projects";
import { FadeIn } from "@/components/motion";

interface ProjectListProps {
  keys: readonly ProjectKey[];
  headingLevel: "h2" | "h3";
}

export async function ProjectList({ keys, headingLevel: Heading }: ProjectListProps) {
  const t = await getTranslations("projects");

  return (
    <ul className="border-b border-white/10">
      {keys.map((key) => {
        const tech = t.raw(`items.${key}.tech`) as string[];
        const name = t(`items.${key}.name`);
        const url = projectUrls[key];

        return (
          <li key={key} className="project-row group">
            <FadeIn className="grid gap-x-10 gap-y-3 py-7 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_2.75rem] md:py-9">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <Heading className="text-xl font-semibold leading-snug">
                    {name}
                  </Heading>
                  <p className="section-label mt-1">{t(`items.${key}.period`)}</p>
                </div>
                {url && (
                  <ProjectLink url={url} label={t("visit", { name })} className="md:hidden" />
                )}
              </div>

              <div className="min-w-0">
                <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {t(`items.${key}.description`)}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tech.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {url && (
                <ProjectLink url={url} label={t("visit", { name })} className="hidden md:flex" />
              )}
            </FadeIn>
          </li>
        );
      })}
    </ul>
  );
}

function ProjectLink({
  url,
  label,
  className,
}: {
  url: string;
  label: string;
  className: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`flex size-11 shrink-0 items-center justify-center border border-white/12 text-muted-foreground transition-colors duration-200 hover:border-accent hover:text-accent ${className}`}
    >
      <ArrowUpRight className="size-4" aria-hidden />
    </a>
  );
}
