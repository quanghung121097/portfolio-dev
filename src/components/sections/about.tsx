import { getTranslations } from "next-intl/server";
import { FadeIn, SectionHeader, StaggerContainer } from "@/components/motion";
import { MotionStaggerItem } from "@/components/motion/interactions";

const timelineKeys = ["step1", "step2", "step3", "step4", "step5"] as const;
const valueKeys = ["productMindset", "problemSolving", "shipping", "learning"] as const;

export async function AboutSection() {
  const t = await getTranslations("about");

  return (
    <section id="about" className="section-padding border-t border-white/6">
      <div className="container-max grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <div className="lg:sticky lg:top-28">
            <SectionHeader headline={t("headline")} subtitle={t("subtitle")} />
          </div>
        </div>

        <ol className="border-l border-white/12">
          {timelineKeys.map((key) => (
            <li key={key} className="relative pb-9 pl-6 last:pb-0 sm:pl-8">
              <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] bg-accent" />
              <FadeIn>
                <h3 className="text-lg font-semibold leading-snug">
                  {t(`timeline.${key}.title`)}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {t(`timeline.${key}.description`)}
                </p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>

      <StaggerContainer className="container-max mt-14 grid gap-x-10 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
        {valueKeys.map((key) => (
          <MotionStaggerItem key={key}>
            <h3 className="font-semibold">{t(`values.${key}.title`)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t(`values.${key}.description`)}
            </p>
          </MotionStaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
