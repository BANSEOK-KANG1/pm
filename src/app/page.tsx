import Hero from "@/components/Hero";
import PmThinkingSection from "@/components/PmThinkingSection";
import FitSection from "@/components/FitSection";
import CasesSection from "@/components/CasesSection";
import AiWorkflowSection from "@/components/AiWorkflowSection";
import SkillGrid from "@/components/SkillGrid";
import Timeline from "@/components/Timeline";
import Contact, { Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <PmThinkingSection alt />
      <FitSection />
      <CasesSection alt />
      <AiWorkflowSection />
      <SkillGrid alt />
      <Timeline />
      <Contact alt />
      <Footer />
    </>
  );
}
