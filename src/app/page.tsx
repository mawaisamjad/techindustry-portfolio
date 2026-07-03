import { Hero } from "@/components/sections/hero";
import { StatsBar } from "@/components/sections/stats-bar";
import { ServicesPreview } from "@/components/sections/services-preview";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { ProcessSection } from "@/components/sections/process-section";
import { IndustriesSection } from "@/components/sections/industries";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FAQSection } from "@/components/sections/faq";
import { CTASection } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <div className="section-glow">
        <ServicesPreview limit={4} />
      </div>
      <ProjectsPreview />
      <div className="section-glow">
        <ProcessSection />
      </div>
      <IndustriesSection />
      <WhyChooseSection />
      <div className="section-glow">
        <TestimonialsSection />
      </div>
      <FAQSection />
      <CTASection />
    </>
  );
}
