"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Github } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  iconFor,
  projects,
  projectsSection,
  type Project,
  type ProjectKind,
} from "@/data/content";

type Filter = (typeof projectsSection.filters)[number];

function initials(title: string) {
  const words = title.split(/[\s—\-+/&]+/).filter((w) => /^[A-Za-z]/.test(w));
  return words.slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "P";
}

function Placeholder({ project }: { project: Project }) {
  const icons = project.stack
    .map((name) => ({ name, src: iconFor(name) }))
    .filter((i): i is { name: string; src: string } => Boolean(i.src))
    .slice(0, 4);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[linear-gradient(to_right,#44FE5410_1px,transparent_1px),linear-gradient(to_bottom,#44FE5410_1px,transparent_1px)] bg-[size:20px_20px]">
      <span aria-hidden="true" className="font-mono text-5xl font-bold text-[#44FE54]/70">
        {initials(project.title)}
      </span>
      {icons.length > 0 && (
        <div className="flex gap-2">
          {icons.map((icon) => (
            <img
              key={icon.name}
              src={icon.src}
              alt={icon.name}
              width={24}
              height={24}
              loading="lazy"
              className="h-6 w-6 object-contain"
            />
          ))}
        </div>
      )}
    </div>
  );
}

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
        {!compact && (
          <div className="relative aspect-video w-full overflow-hidden bg-muted/20 border-b border-border/50">
            {project.image ? (
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                width={640}
                height={360}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <Placeholder project={project} />
            )}
          </div>
        )}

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

function Group({ title, kind, items }: { title?: string; kind: ProjectKind; items: Project[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mb-12">
      {title && <h3 className="font-mono text-sm uppercase tracking-wider text-[#44FE54] mb-5">{title}</h3>}
      <div
        className={`grid gap-6 ${
          kind === "featured" ? "md:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"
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
    <section id="projects" className="py-24 px-4 md:px-8 border-b border-border/40 relative">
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
