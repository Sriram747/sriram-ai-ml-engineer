import { lazy } from 'react';
import { LazyCanvas } from '../components/common/LazyCanvas';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { HeroSection, HeroStaticCoreFallback } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ResumeSection } from '../components/sections/ResumeSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { TimelineSection } from '../components/sections/TimelineSection';
import { WorkflowSection } from '../components/sections/WorkflowSection';
import { ProjectVisualRenderer } from '../components/three/ProjectVisualRenderer';

const HeroNeuralCoreScene = lazy(
  () => import('../components/three/HeroNeuralCoreScene')
);

export function HomePage() {
  return (
    <main>
      <HeroSection
        sceneSlot={
          <LazyCanvas
            fallback={<HeroStaticCoreFallback />}
            simulationLabel="Illustrative simulation"
            heightClass="h-80 sm:h-96"
            ariaLabel="Interactive 3D neural network and AI core"
          >
            <HeroNeuralCoreScene />
          </LazyCanvas>
        }
      />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection
        renderVisual={(project) => <ProjectVisualRenderer project={project} />}
      />
      <WorkflowSection />
      <TimelineSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}
