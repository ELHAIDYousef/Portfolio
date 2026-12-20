import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import { profile, footer } from "@/data/content";

// Sections below the hero are split into their own chunks (still server-rendered)
const Guide = dynamic(() => import("@/components/sections/Guide"), { ssr: true });
const JobOffer = dynamic(() => import("@/components/sections/JobOffer"), { ssr: true });
const Documents = dynamic(() => import("@/components/sections/Documents"), { ssr: true });
const Videos = dynamic(() => import("@/components/sections/Videos"), { ssr: true });
const LinkedInSection = dynamic(() => import("@/components/sections/LinkedIn"), { ssr: true });
const About = dynamic(() => import("@/components/sections/About"), { ssr: true });
const Experience = dynamic(() => import("@/components/sections/Experience"), { ssr: true });
const Projects = dynamic(() => import("@/components/sections/Projects"), { ssr: true });
const Skills = dynamic(() => import("@/components/sections/Skills"), { ssr: true });
const Certifications = dynamic(() => import("@/components/sections/Certifications"), { ssr: true });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: true });

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background font-sans">
      <Hero />
      <Guide />
      <JobOffer />
      <Documents />
      <Videos />
      <LinkedInSection />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />

      <footer className="py-8 text-center border-t border-border/40 text-muted-foreground text-sm bg-zinc-50/50 dark:bg-black/50">
        <p className="font-mono">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono mt-1">{footer.text}</p>
      </footer>
    </main>
  );
}
