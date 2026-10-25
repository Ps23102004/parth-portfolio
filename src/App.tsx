import { TopNav } from './components/navigation/TopNav';
import { HeroSection } from './components/hero/HeroSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { SimulatorsSection } from './components/simulators/SimulatorsSection';
import { ExpectationRealityToggle } from './components/experience/ExpectationRealityToggle';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { EngineeringFooter } from './components/footer/EngineeringFooter';
import { CosmicShaderCanvas } from './components/common/CosmicShaderCanvas';

export function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] selection:bg-[#FF5722]/20 selection:text-[#1C1917] relative overflow-hidden">
      {/* Background Interactive Warm Ambient Shader Particles */}
      <CosmicShaderCanvas />

      {/* Fixed Frosted Navigation */}
      <TopNav />

      {/* Main Storytelling Sections */}
      <main className="relative z-10">
        {/* Chapter 1: Introduction & Working Philosophy */}
        <HeroSection />

        {/* Chapter 2: Selected Work (Netflix-Style Hover Expandable Cards) */}
        <ProjectsSection />

        {/* Chapter 3: Inside the Systems (Tactile Hardware Console, Scrubber, Matcher) */}
        <SimulatorsSection />

        {/* Chapter 4: Field Notes (What Broke in Production: Expectation vs Reality) */}
        <div id="failures">
          <ExpectationRealityToggle />
        </div>

        {/* Chapter 5: Engineering Practice & Credentials (Handshake AI, FarmBot, Education) */}
        <ExperienceSection />

        {/* Chapter 6: Technical Depth & Operational Matrix */}
        <SkillsSection />
      </main>

      {/* Engineering Footer */}
      <EngineeringFooter />
    </div>
  );
}

export default App;
