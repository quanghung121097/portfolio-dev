"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FadeIn, SectionHeader } from "@/components/motion";

const experienceKeys = ["freelance", "coolmate", "cowell", "vccorp"] as const;
const ease = [0.16, 1, 0.3, 1] as const;

export function ExperienceSection() {
  const t = useTranslations("experience");
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="section-padding border-t border-white/6">
      <div className="container-max">
        <SectionHeader
          headline={t("headline")}
          subtitle={t("subtitle")}
        />

        <div className="border-b border-white/10">
          {experienceKeys.map((key, index) => {
            const isActive = activeIndex === index;
            const technologies = t.raw(`items.${key}.technologies`) as string[];
            const responsibilities = t.raw(`items.${key}.responsibilities`) as string[];
            const achievements = t.raw(`items.${key}.achievements`) as string[];

            return (
              <FadeIn key={key} delay={index * 0.07}>
                <div className="border-t border-white/10">
                  {/* ── Header row (clickable) ── */}
                  <h3>
                  <button
                    type="button"
                    aria-controls={`experience-${key}`}
                    onClick={() => setActiveIndex(isActive ? null : index)}
                    className="w-full text-left py-6 md:py-7 group"
                    aria-expanded={isActive}
                  >
                    <span className="flex items-start justify-between gap-5">
                      <span className="block min-w-0">
                        {/* Company + Role */}
                        <span className="block text-lg md:text-xl font-semibold leading-snug group-hover:text-accent-text transition-colors duration-200">
                          {t(`items.${key}.company`)}
                        </span>
                        <span className="mt-1 block text-[0.9375rem] font-normal text-muted-foreground">
                          {t(`items.${key}.role`)}
                        </span>
                        <span className="section-label mt-1 block font-normal sm:hidden">
                          {t(`items.${key}.period`)}
                        </span>
                      </span>

                      {/* Period + toggle */}
                      <span className="flex items-center gap-4 flex-shrink-0 pt-0.5">
                        <span className="section-label font-normal hidden sm:block">
                          {t(`items.${key}.period`)}
                        </span>
                        <motion.span
                          animate={{ rotate: isActive ? 45 : 0 }}
                          transition={{ duration: 0.25, ease }}
                          className="text-muted-foreground group-hover:text-foreground transition-colors size-6 flex items-center justify-center"
                        >
                          <Plus className="size-5" aria-hidden />
                        </motion.span>
                      </span>
                    </span>
                  </button>
                  </h3>

                  {/* ── Expanded detail ── */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`experience-${key}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                        className="overflow-hidden"
                      >
                        <div className="pb-9 space-y-7">
                          {/* Impact statement */}
                          <p className="max-w-3xl leading-relaxed text-foreground/85">
                            {t(`items.${key}.impact`)}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
                            {/* Responsibilities */}
                            <div>
                              <p className="mb-3 text-sm font-semibold">
                                {t("labels.responsibilities")}
                              </p>
                              <ul className="space-y-3">
                                {responsibilities.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-3 text-[0.9375rem] text-muted-foreground leading-relaxed"
                                  >
                                    <span className="mt-[0.6em] size-1.5 bg-white/30 flex-shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Achievements */}
                            <div>
                              <p className="mb-3 text-sm font-semibold">
                                {t("labels.achievements")}
                              </p>
                              <ul className="space-y-3">
                                {achievements.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-3 text-[0.9375rem] text-muted-foreground leading-relaxed"
                                  >
                                    <span className="mt-[0.6em] size-1.5 bg-accent flex-shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Technologies */}
                          <div className="flex flex-wrap gap-2">
                            {technologies.map((tech) => (
                              <span
                                key={tech}
                                className="tag"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
