import CtaSection from "@/components/sections/CtaSection";
import Features from "@/components/sections/Features";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Pricing from "@/components/sections/Pricing";
import Steps from "@/components/sections/Steps";
import UseCase from "@/components/sections/UseCase";

export default async function page() {
  return (
    <main className="min-h-svh bg-gradient-to-br from-slate-50 to-blue-50">
      <div>
        <Hero />
        <Features />
        <Steps />
        <UseCase />
        <Pricing />
        <CtaSection />
        <Footer />
      </div>
    </main>
  );
}
