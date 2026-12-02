import "@/components/home/home.css";
import type { Metadata } from "next";
import { CatalogSection } from "@/components/home/catalog-section";
import { EcosystemSection } from "@/components/home/ecosystem-section";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { FreeCoursesSection } from "@/components/home/free-courses-section";
import { Hero } from "@/components/home/hero";
import { LearningSection } from "@/components/home/learning-section";
import { MentorsSection } from "@/components/home/mentors-section-server";
import { SimulatorSection } from "@/components/home/simulator-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { VideoShowcase } from "@/components/home/video-showcase";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Aprende a invertir",
  description: "Formación en inversión y finanzas con Traders Business School.",
};

export default function HomePage() {
  return (
    <main className="min-w-0 overflow-clip bg-[#0d0d0f]">
      <SiteHeader />
      <div className="tbs-grid-light relative z-10 flex min-h-[1226px] flex-col rounded-b-[20px] pb-1 pt-10 xl:h-auto xl:gap-[60px] xl:pb-3 xl:pt-[60px]">
        <Hero />
        <VideoShowcase />
      </div>

      <div className="-mt-7">
        <SimulatorSection />
      </div>

      <div className="overflow-clip rounded-[20px] bg-[#0d0d0f]">
        <EcosystemSection />
        <LearningSection />
      </div>

      <CatalogSection />

      <TestimonialsSection />
      <MentorsSection />
      <FreeCoursesSection light className="!h-auto bg-[#f4f4f5] pb-20 xl:!pt-[120px] xl:pb-[120px]" />
      <div className="tbs-grid-dark overflow-hidden rounded-t-[20px]">
        <AppFooterSection />
      </div>
    </main>
  );
}
