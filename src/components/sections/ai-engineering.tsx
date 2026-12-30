import { getTranslations } from "next-intl/server";
import { FadeIn, SectionHeader, StaggerContainer } from "@/components/motion";
import { MotionStaggerItem } from "@/components/motion/interactions";

const toolKeys = ["openai", "cursor", "claude", "copilot", "prompt"] as const;
const workflowSteps = ["step1", "step2", "step3", "step4", "step5"] as const;

export async function AIEngineeringSection() {
  const t = await getTranslations("aiEngineering");

  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-max">
        <SectionHeader headline={t("headline")} subtitle={t("subtitle")} />

        <StaggerContainer className="border-b border-white/10">
          {toolKeys.map((key) => (
            <MotionStaggerItem
              key={key}
              className="grid gap-1.5 border-t border-white/10 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8"
            >
              <h3 className="font-semibold">{t(`tools.${key}.name`)}</h3>
              <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">
                {t(`tools.${key}.description`)}
              </p>
            </MotionStaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-12">
          <h3 className="font-semibold">{t("workflowLabel")}</h3>
          <ol className="mt-5 grid gap-px border border-white/10 bg-white/10 md:grid-cols-5">
            {workflowSteps.map((step, index) => (
              <li key={step} className="flex items-baseline gap-3 bg-background px-4 py-4 text-sm md:flex-col md:gap-2">
                <span className="font-mono text-accent-text">{index + 1}</span>
                {t(`workflow.${step}`)}
              </li>
            ))}
          </ol>
        </FadeIn>
      </div>
    </section>
  );
}
