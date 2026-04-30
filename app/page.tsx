import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import StarStrip from "@/components/StarStrip";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Standards from "@/components/Standards";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Schema from "@/components/Schema";

export default function Page() {
  return (
    <main className="relative min-h-[100dvh] bg-[var(--paper)] text-[var(--ink)]">
      <Schema />
      <Header />
      <Hero />
      <Ticker />
      <StarStrip />
      <Services />
      <Process />
      <Standards />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
