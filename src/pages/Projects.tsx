import { useEffect } from 'react';
import ProjectsGrid from '../components/ProjectsGrid';

export default function Projects() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="relative z-20 min-h-screen">
      <ProjectsGrid />
    </div>
  );
}
