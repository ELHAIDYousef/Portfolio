"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Github } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCover } from "@/components/ui/ProjectCover";
import {
  projects,
  projectsSection,
  type Project,
  type ProjectKind,
} from "@/data/content";

type Filter = (typeof projectsSection.filters)[number];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const compact = project.kind !== "featured";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: (index % 3) * 0.08 }}
      layout
    >
      <Card className="group overflow-hidden bg-background/50 border-border/50 hover:border-primary/40 transition-colors h-full flex flex-col">
        {!compact && <ProjectCover project={project} />}

        <CardContent className={`flex flex-col flex-grow ${compact ? "p-5" : "p-6"}`}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className={`font-bold group-hover:text-primary transition-colors ${compact ? "text-lg" : "text-xl"}`}>
              {project.title}
            </h3>
            {project.status && (
              <Badge variant="outline" className="shrink-0 text-[10px] border-[#44FE54]/50 text-[#44FE54]">
                {project.status}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm flex-grow leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-mono text-[11px]">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border/40">
            {project.links.map((link) => (
              <ExternalLink
                key={link.url}
                href={link.url}
                aria-label={`${project.title} — ${link.label} on GitHub`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                <Github className="h-4 w-4" />
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CompactRow({ project }: { project: Project }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg border border-border/50 bg-background/50 px-4 py-3">
      <div className="min-w-0">
        <h4 className="font-semibold text-sm truncate">{project.title}</h4>
        <p className="text-xs text-muted-foreground truncate">{project.description}</p>
      </div>
      <div className="flex shrink-0 gap-3">
        {project.links.map((link) => (
          <ExternalLink
            key={link.url}
            href={link.url}
            aria-label={`${project.title} — ${link.label} on GitHub`}
            className="text-foreground hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" />
          </ExternalLink>
        ))}
      </div>
    </li>
  );
}

function Group({ title, kind, items }: { title?: string; kind: ProjectKind; items: Project[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mb-12">
      {title && <h3 className="font-mono text-sm uppercase tracking-wider text-[#44FE54] mb-5">{title}</h3>}
      {kind !== "featured" && (
        <ul className="grid gap-2 md:hidden">
          {items.map((project) => (
            <CompactRow key={project.id} project={project} />
          ))}
        </ul>
      )}
      <div
        className={`grid gap-6 ${
          kind === "featured" ? "md:grid-cols-2 lg:grid-cols-3" : "hidden md:grid md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        <AnimatePresence mode="popLayout">
          {items.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = projects.filter((p) => filter === "All" || p.tags.includes(filter));
  const byKind = (kind: ProjectKind) => visible.filter((p) => p.kind === kind);

  return (
    <section id="projects" className="py-24 px-4 md:px-8 border-b border-border/40 relative overflow-hidden">
      <div className="absolute left-0 bottom-1/4 -z-10 m-auto h-[300px] w-[300px] rounded-full bg-[#44FE54]/10 opacity-30 blur-[100px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title={projectsSection.title} />

        <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2 mb-12">
          {projectsSection.filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "border-[#44FE54] bg-[#44FE54] text-black"
                  : "border-border/60 text-zinc-300 hover:border-[#44FE54]/60 hover:text-[#44FE54]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <Group kind="featured" items={byKind("featured")} />
        <Group kind="lab" title={projectsSection.labsTitle} items={byKind("lab")} />
        <Group kind="practice" title={projectsSection.practiceTitle} items={byKind("practice")} />

        {visible.length === 0 && (
          <p className="text-center text-muted-foreground">{projectsSection.empty}</p>
        )}
      </div>
    </section>
  );
}
