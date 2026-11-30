import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { How } from "@/components/sections/How";
import { MobileCta } from "@/components/sections/MobileCta";
import { Problem } from "@/components/sections/Problem";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Phase D·E에서 채울 섹션 자리. id는 헤더 CTA·앵커 이동에 쓴다. */
const SECTIONS = [
  { id: "event", label: "Event", step: "E1·E2" },
] as const;

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <Hero />
        <Problem />
        <How />
        <Features />

        {SECTIONS.map(({ id, label, step }) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-title`}
            className="scroll-mt-16 border-t border-border py-section"
          >
            <Container>
              <SectionHeading id={`${id}-title`} eyebrow={`${label} 자리 (${step})`} title={label} />
            </Container>
          </section>
        ))}

        <Faq />
        <CtaBand />
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}
