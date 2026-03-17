import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import PainPoints from "@/components/home/PainPoints";
import Solution from "@/components/home/Solution";
import Process from "@/components/home/Process";
import Templates from "@/components/home/Templates";
import Pricing from "@/components/home/Pricing";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Solution />
        <Process />
        <Templates />
        <Pricing />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
