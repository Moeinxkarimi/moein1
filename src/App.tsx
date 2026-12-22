import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import type { ProjectItem } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleOpenProject = (project: ProjectItem, imageIndex = 0) => {
    setSelectedProject(project);
    setSelectedImageIndex(imageIndex);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main
        className="min-h-screen w-full bg-[#EEE9FB] text-[#1A0A2A]"
        style={{ overflowX: 'clip' }}
      >
        <HeroSection onOpenContact={() => setContactOpen(true)} />
        <MarqueeSection />
        <AboutSection onOpenContact={() => setContactOpen(true)} />
        <ServicesSection />
        <ProjectsSection onOpenProject={handleOpenProject} />

        <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
        <ProjectModal
          project={selectedProject}
          initialImageIndex={selectedImageIndex}
          onClose={() => setSelectedProject(null)}
        />
      </main>
    </MotionConfig>
  );
}
