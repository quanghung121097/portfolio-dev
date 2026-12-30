import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/motion";

const companyKeys = ["coolmate", "cowell", "vccorp"] as const;

export async function CompaniesSection() {
  const t = await getTranslations("companies");

  return (
    <section className="border-t border-white/6 px-5 py-10 sm:px-6 lg:px-8">
      <FadeIn className="container-max grid gap-6 lg:grid-cols-[14rem_1fr] lg:items-center lg:gap-10">
        <h2 className="section-label">{t("headline")}</h2>
        <ul className="grid gap-5 sm:grid-cols-3 sm:gap-8">
          {companyKeys.map((key) => (
            <li key={key}>
              <p className="text-lg font-semibold">{t(`items.${key}.name`)}</p>
              <p className="section-label">{t(`items.${key}.domain`)}</p>
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}
