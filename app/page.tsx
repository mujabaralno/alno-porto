'use client'
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectSection } from "@/components/sections/project-section";
import { ContactSection } from "@/components/sections/contact-section";
import Footer from "@/components/shared/footer";

export default function Home() {
  return (
    <div id="top" className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <AboutSection />
      <ProjectSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
