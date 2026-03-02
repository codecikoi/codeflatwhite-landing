import GradientBackground from "@/components/GradientBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionWrapper from "@/components/SectionWrapper";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <GradientBackground />
      <Navbar />
      <main>
        <Hero />
        <SectionWrapper id="projects">
          <Projects />
        </SectionWrapper>
        <SectionWrapper id="tech">
          <TechStack />
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
