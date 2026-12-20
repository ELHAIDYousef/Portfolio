"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Github, FolderGit2, Server } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

// --- TypeScript Interfaces ---
interface ProjectLink {
  label: string;
  url: string;
  icon: React.ReactNode;
}

interface Project {
  id: number;
  title: string;
  description: string;
  image?: string;
  github?: string; // Optional for legacy projects
  demo?: string; // Optional for legacy projects
  links?: ProjectLink[]; // Optional for dual-stack projects
}

export default function Projects() {
  const ALL_PROJECTS: Project[] = [
    {
      id: 1,
      title: "Student Clubs Management Platform",
      description:
        "A modern web platform designed to centralize management of student clubs, events, announcements, and resource reservations within a university environment.",
      image: "/projects/project1.png",
      github: "https://github.com/ELHAIDYousef/gestion_clubs.git",
    },
    {
      id: 2,
      title: "LuxeMarket — AI-Powered E-commerce",
      description:
        "A full-stack Japandi e-commerce ecosystem vibe-coded in an intensive sprint using React 19 and FastAPI. Features real-time AIDA marketing analytics and agentic AI integrations.",
      image: "/projects/project2.png",
      github: "https://github.com/ELHAIDYousef/luxe-market.git",
    },
    {
      id: 3,
      title: "Enterprise ERP: Stock & Invoicing System",
      description:
        "A production-grade Graduation Project (PFE). Features a Spring Boot 3 REST API with JWT security and an Angular 13 dashboard. Includes automated PDF invoicing via JasperReports and real-time data visualization.",
      image: "/projects/project3.png",
      links: [
        {
          label: "Frontend (Angular)",
          url: "https://github.com/ELHAIDYousef/pfe-gestion-stock-frontend.git",
          icon: <FolderGit2 className="h-6 w-6" />,
        },
        {
          label: "Backend (Spring Boot)",
          url: "https://github.com/ELHAIDYousef/stock.git",
          icon: <Server className="h-6 w-6" />,
        },
      ],
    },
    // {
    //   id: 4,
    //   title: "React Management Dashboard",
    //   description:
    //     "Admin panel for real-time monitoring of IoT devices and system metrics.",
    //   image: "/projects/project3.png",
    //   demo: "https://demo.com",
    // },
    // {
    //   id: 5,
    //   title: "Library Management System",
    //   description:
    //     "Java EE application for managing books, members, and issuing records.",
    //   github: "https://github.com",
    //   demo: "https://demo.com",
    // },
    // {
    //   id: 6,
    //   title: "Portfolio v1",
    //   description:
    //     "Previous iteration of personal portfolio built with pure React and CSS.",
    //   demo: "https://demo.com",
    // },
    // {
    //   id: 7,
    //   title: "Report Generator Tool",
    //   description:
    //     "JasperReports integration tool for generating automated PDF/Excel summaries.",
    //   github: "https://github.com",
    // },
  ];

  const [visibleCount, setVisibleCount] = useState(3);

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 3, ALL_PROJECTS.length));
  };

  return (
    <section
      id="projects"
      className="py-24 px-4 md:px-8 border-b border-border/40 relative"
    >
      <div className="absolute left-0 bottom-1/4 -z-10 m-auto h-[300px] w-[300px] rounded-full bg-[#44FE54]/10 opacity-30 blur-[100px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Projects" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <AnimatePresence>
            {ALL_PROJECTS.slice(0, visibleCount).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
                layout
              >
                <Card className="group overflow-hidden bg-background/50 border-border/50 hover:border-primary/40 transition-colors h-full flex flex-col">
                  <div className="relative aspect-video w-full overflow-hidden bg-muted/20 border-b border-border/50">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 z-0">
                        <FolderGit2 className="h-20 w-20" />
                      </div>
                    )}

                    {/* Links Overlay */}
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center gap-4">
                      {project.links ? (
                        project.links.map((link, lIndex) => (
                          <a
                            key={lIndex}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            title={link.label}
                            className="p-3 bg-primary/20 rounded-full text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110 flex flex-col items-center gap-1"
                          >
                            {link.icon}
                            <span className="text-[10px] font-medium uppercase tracking-tighter">
                              {link.label.split(" ")[0]}
                            </span>
                          </a>
                        ))
                      ) : (
                        <>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              title="GitHub Repository"
                              className="p-3 bg-primary/20 rounded-full text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                            >
                              <Github className="h-6 w-6" />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              title="Live Demo"
                              className="p-3 bg-primary/20 rounded-full text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                            >
                              <ExternalLink className="h-6 w-6" />
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <CardContent className="p-6 flex flex-col flex-grow">
                    <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm flex-grow leading-relaxed">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visibleCount < ALL_PROJECTS.length && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mt-8"
          >
            <Button
              onClick={loadMore}
              size="lg"
              variant="outline"
              className="min-w-[200px] border-primary/20 hover:bg-primary/10"
            >
              Load More
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
