import { CtaBand } from "@/components/sections/CtaBand";
import { Event } from "@/components/sections/Event";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { How } from "@/components/sections/How";
import { MobileCta } from "@/components/sections/MobileCta";

export default function Home() {
  return (
    <>
      <Header />

      <main id="main" className="flex-1">
        <Hero />
        <How />
        <Event />
        <Faq />
        <CtaBand />
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}
