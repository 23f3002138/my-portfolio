import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectsGrid from '@/components/ProjectsGrid';
import GroupProject from '@/components/GroupProject';
import About from '@/components/About';
import AchievementsTimeline from '@/components/AchievementsTimeline';
import ResumeSection from '@/components/ResumeSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectsGrid />
        <GroupProject />
        <About />
        <AchievementsTimeline />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
