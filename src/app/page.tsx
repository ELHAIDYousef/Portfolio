import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";

// Strictly lazy load sections
const About = dynamic(() => import("@/components/sections/About"), { ssr: true });
const Skills = dynamic(() => import("@/components/sections/Skills"), { ssr: true });
const Resume = dynamic(() => import("@/components/sections/Resume"), { ssr: true });
const Certifications = dynamic(() => import("@/components/sections/Certifications"), { ssr: true });
const Projects = dynamic(() => import("@/components/sections/Projects"), { ssr: true });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: true });

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background font-sans">
      <Hero />
      <About />
      <Skills />
      <Resume />
      <Certifications />
      <Projects />
      <Contact />

      <footer className="py-8 text-center border-t border-border/40 text-muted-foreground text-sm bg-zinc-50/50 dark:bg-black/50">
        <p className="font-mono">
          &copy; {new Date().getFullYear()} ELHAID Yousef. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
