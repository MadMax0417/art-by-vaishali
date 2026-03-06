import { CtaBanner } from "./cta-banner";
import { HeroSection } from "./hero";
import { ProcessSection } from "./process";
import { ProjectsSection } from "./projects";

export function HomePage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_0%_20%,#3f245f_0,#1f1434_42%,#140d24_100%)] text-white">

      <main>
        <HeroSection />
        <ProjectsSection />
        <ProcessSection />
        <CtaBanner />
      </main>

    </div>
  );
}
