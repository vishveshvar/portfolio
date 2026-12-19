import Atmosphere from "@/components/Atmosphere";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import Process from "@/components/Process";
import Inquiry from "@/components/Inquiry";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <Atmosphere />
        <Works />
        <Skills />
        <Process />
        <Services />
        <Inquiry />
      </main>
      <Footer />
    </>
  );
}
