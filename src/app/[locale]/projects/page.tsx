import { setRequestLocale, getTranslations } from "next-intl/server";
import { ProjectList } from "@/components/sections/project-list";
import { ProjectSpotlight } from "@/components/sections/project-spotlight";
import { PROJECT_KEYS, SPOTLIGHT_PROJECT_KEY } from "@/config/projects";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projectsPage");

  return (
    <div className="section-padding !pt-28 md:!pt-36">
      <div className="container-max">
        <h1 className="hero-display">{t("title")}</h1>
        <p className="mb-10 mt-4 max-w-2xl leading-relaxed text-muted-foreground md:mb-14">
          {t("description")}
        </p>
        <ProjectSpotlight headingLevel="h2" />
        <ProjectList
          headingLevel="h2"
          keys={PROJECT_KEYS.filter((key) => key !== SPOTLIGHT_PROJECT_KEY)}
        />
      </div>
    </div>
  );
}
