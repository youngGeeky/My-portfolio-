import { useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LeadershipSection } from './components/LeadershipSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectCategory, ProjectItem } from './data/portfolio';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');

  const handleOpenContact = (subject = '') => {
    setContactSubject(subject);
    setContactOpen(true);
  };

  const handleRequestAccess = (title: string) => {
    const formatted = title.includes(':') ? title : `Access / Inquiry: ${title}`;
    handleOpenContact(formatted);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B]">
      <Navbar onOpenContact={handleOpenContact} />

      <main className="flex-1">
        <Hero />
        <MarqueeDivider />
        <ProjectsSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onSelectProject={setSelectedProject}
          onRequestAccess={handleRequestAccess}
        />
        <LeadershipSection />
        <SkillsSection onFilterBySkill={setActiveCategory} />
      </main>

      <Footer onOpenContact={handleOpenContact} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestAccess={handleRequestAccess}
      />

      <ContactModal
        isOpen={contactOpen}
        initialSubject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
