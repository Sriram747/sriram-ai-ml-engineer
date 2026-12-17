import { lazy } from 'react';
import { ProjectItem } from '../../data/projects';
import { LazyCanvas } from '../common/LazyCanvas';
import { DefaultProjectVisualFallback } from '../sections/ProjectsSection';
import { HealthcareChartVisual } from './HealthcareChartVisual';
import { ResearchVisual } from './ResearchVisual';

const FinAssistScene = lazy(() => import('./FinAssistScene'));
const EdgeMaintenanceScene = lazy(() => import('./EdgeMaintenanceScene'));
const FootstepTileScene = lazy(() => import('./FootstepTileScene'));

export function ProjectVisualRenderer({ project }: { project: ProjectItem }) {
  if (project.sceneType === 'healthcare') {
    return <HealthcareChartVisual />;
  }

  if (project.sceneType === 'research') {
    return <ResearchVisual />;
  }

  const fallback = <DefaultProjectVisualFallback project={project} />;

  if (project.sceneType === 'finassist') {
    return (
      <LazyCanvas
        fallback={fallback}
        simulationLabel={project.simulationLabel}
        ariaLabel="FinAssist 3D multilingual pipeline simulation"
      >
        <FinAssistScene />
      </LazyCanvas>
    );
  }

  if (project.sceneType === 'edge-ai') {
    return (
      <LazyCanvas
        fallback={fallback}
        simulationLabel={project.simulationLabel}
        ariaLabel="Edge-AI predictive maintenance 3D motor simulation"
      >
        <EdgeMaintenanceScene />
      </LazyCanvas>
    );
  }

  return (
    <LazyCanvas
      fallback={fallback}
      simulationLabel={project.simulationLabel}
      ariaLabel="Footstep energy harvesting interactive 3D tile simulation"
    >
      <FootstepTileScene />
    </LazyCanvas>
  );
}
