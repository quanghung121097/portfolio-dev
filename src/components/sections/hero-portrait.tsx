import Image from "next/image";

export function HeroPortrait({ alt }: { alt: string }) {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden border-b-4 border-accent bg-card sm:max-w-[340px] lg:max-w-[400px]">
      <Image
        src="/hero-section-nobg.png"
        alt={alt}
        fill
        priority
        sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 400px"
        className="object-contain object-bottom"
      />
    </div>
  );
}
