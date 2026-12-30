import { getTranslations } from "next-intl/server";
import { SectionHeader, StaggerContainer } from "@/components/motion";
import { MotionStaggerItem } from "@/components/motion/interactions";

const categoryKeys = ["backend", "frontend", "databases", "devops", "ai", "apis"] as const;

export async function TechStackSection() {
  const t = await getTranslations("techStack");

  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-max">
        <SectionHeader headline={t("headline")} subtitle={t("subtitle")} />
        <StaggerContainer className="border-b border-white/10">
          {categoryKeys.map((key) => (
            <MotionStaggerItem
              key={key}
              className="grid gap-3 border-t border-white/10 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
            >
              <h3 className="font-semibold sm:pt-1">{t(`categories.${key}`)}</h3>
              <ul className="flex flex-wrap gap-2">
                {(t.raw(`skills.${key}`) as string[]).map((skill) => (
                  <li key={skill} className="tag !px-3 !py-1.5 !text-sm !text-foreground/85">
                    {skill}
                  </li>
                ))}
              </ul>
            </MotionStaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
