import { Suspense, lazy, useEffect } from "react";
import Navbar from "../components/Navbar";
import Preloader from "../components/Preloader";
import ScrollProgress from "../components/ScrollProgress";
import Hero from "../components/Hero";
import TechMarquee from "../components/TechMarquee";
import About from "../components/About";
const Skills = lazy(() => import("../components/Skills"));
const Timeline = lazy(() => import("../components/Timeline"));
const LiveDemos = lazy(() => import("../components/LiveDemos"));
const ResearchSection = lazy(() => import("../components/ResearchSection"));
const FeaturedProjects = lazy(() => import("../components/FeaturedProjects"));
const GithubProjects = lazy(() => import("../components/GithubProjects"));
const Contact = lazy(() => import("../components/Contact"));
const Footer = lazy(() => import("../components/Footer"));
import { profile } from "../data/portfolioData";
import useVisitNotifier from "../hooks/useVisitNotifier";
const ChatWidget = lazy(() => import("../components/ChatWidget"));
const CursorGlow = lazy(() => import("../components/CursorGlow"));
const CvPreview = lazy(() => import("../components/CvPreview"));
const CommandMenu = lazy(() => import("../components/CommandMenu"));

export default function Home() {
  useVisitNotifier();

  // Other pages change the title; coming back here has to set it again.
  useEffect(() => {
    document.title = `${profile.name} — ML Researcher & Full-Stack Developer`;
  }, []);

  return (
    <div className="prose-justify min-h-screen bg-bg text-text">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-text focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TechMarquee />
      <Suspense fallback={null}>
        <LiveDemos />
      </Suspense>
        <About />
      <Suspense fallback={null}>
        <Skills />
        <Timeline />
        <ResearchSection />
        <FeaturedProjects />
        <GithubProjects />
        <Contact />
      </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <ChatWidget />
        <CvPreview />
        <CommandMenu />
        <CursorGlow />
      </Suspense>
    </div>
  );
}
