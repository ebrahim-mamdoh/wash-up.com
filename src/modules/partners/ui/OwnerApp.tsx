import { useTranslations } from "next-intl";
import { BellRing, Check, Smartphone } from "lucide-react";
import { Container, Eyebrow, Section } from "@/shared/ui/Section";
import { Reveal } from "@/shared/ui/Reveal";
import { WordsReveal } from "@/shared/ui/TextReveal";
import { Parallax } from "@/shared/ui/Parallax";
import { LazyMount } from "@/shared/ui/LazyMount";
import { StoreBadges } from "@/shared/ui/StoreBadges";
import { PhoneFrame } from "@/shared/mock/Phone";
import { OwnerHomeScreen } from "@/shared/mock/OwnerScreen";
import { Bubbles } from "@/shared/mock/Bubbles";
import { SITE } from "@/lib/site";

/** The wash owner app (WashUp Owner): what it does and where to get it. */
export function OwnerApp() {
  const t = useTranslations("partnersPage.ownerApp");
  const points = t.raw("points") as string[];

  return (
    <Section id="owner-app" tone="subtle" pad="py-20 sm:py-28">
      <Bubbles count={8} seed={17} />
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div className="text-center lg:text-start">
          <Reveal>
            <Eyebrow icon={<Smartphone className="size-4 text-brand-600" />}>{t("eyebrow")}</Eyebrow>
          </Reveal>
          <WordsReveal text={t("title")} highlight={t.raw("highlight") as string[]} className="mt-5 text-[clamp(30px,4.2vw,54px)] leading-[1.15]" />
          <Reveal delay={120}>
            <p className="mx-auto mt-5 max-w-[520px] text-[17.5px] leading-[1.85] text-[var(--fg-muted)] lg:mx-0">{t("lede")}</p>
          </Reveal>
          <ul className="mx-auto mt-7 grid max-w-[520px] gap-3 text-start lg:mx-0">
            {points.map((point, i) => (
              <Reveal as="li" key={point} delay={i * 70} className="flex items-start gap-2.5 text-[15.5px] leading-relaxed">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-600">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {point}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={220}>
            <StoreBadges links={SITE.ownerApp} appName={t("appName")} className="mt-9 justify-center lg:justify-start" />
            <p className="mt-4 text-[13px] font-semibold text-[var(--fg-subtle)]">{t("note")}</p>
          </Reveal>
        </div>

        {/* Centring uses inset + mx-auto because Parallax owns the `translate` property. */}
        <div className="relative mx-auto h-[560px] w-full max-w-[420px] sm:h-[600px]">
          <Parallax speed={0.12} className="absolute inset-x-0 top-4 mx-auto w-[260px] rotate-[-4deg] sm:w-[270px]">
            <LazyMount className="aspect-[9/19.2]">
              <PhoneFrame>
                <OwnerHomeScreen />
              </PhoneFrame>
            </LazyMount>
          </Parallax>
          <Parallax speed={-0.16} className="absolute end-0 top-20 z-10 sm:-end-6">
            <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 p-3 pe-5 text-[#0b1b3a] shadow-[var(--shadow-float)] backdrop-blur">
              <span className="grid size-10 place-items-center rounded-xl bg-brand-grad text-white">
                <BellRing className="size-5" />
              </span>
              <span>
                <span className="block text-[14px] font-bold">{t("toastTitle")}</span>
                <span className="block text-[12px] text-[#5f6b80]">{t("toastBody")}</span>
              </span>
            </div>
          </Parallax>
        </div>
      </Container>
    </Section>
  );
}
