import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HeroCanvas from '@/components/HeroCanvas';
import ProjectsGrid from '@/components/ProjectsGrid';
import GroupProject from '@/components/GroupProject';
import About from '@/components/About';
import TerminalSection from '@/components/TerminalSection';
import AchievementsTimeline from '@/components/AchievementsTimeline';
import ResumeSection from '@/components/ResumeSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <HeroCanvas />
      <Navbar />
      <main>
        <Hero />
        <ProjectsGrid />
        <GroupProject />
        <TerminalSection />
        <About />
        <AchievementsTimeline />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
