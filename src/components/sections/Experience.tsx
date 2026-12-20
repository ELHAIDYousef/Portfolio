"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/badge";
import {
  education,
  experience,
  experienceSection,
  type TimelineItem,
} from "@/data/content";

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="space-y-10 border-l-2 border-border/50 ml-3 pl-8 relative">
      {items.map((item) => (
        <div key={`${item.org}-${item.date}`} className="relative">
          <span className="absolute -left-[42px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-background"></span>
          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-medium">{item.title}</h4>
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-1">
              <span className="font-semibold text-foreground">{item.org}</span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1 w-full sm:w-auto">
                <Calendar className="h-3 w-3" /> {item.date}
              </span>
            </div>
            {item.description && (
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            )}
            {item.stack && (
              <div className="flex flex-wrap gap-2 mt-1">
                {item.stack.map((tech) => (
                  <Badge key={tech} variant="outline" className="font-mono text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 md:px-8 border-b border-border/40 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -z-10 m-auto h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#44FE54]/10 opacity-20 blur-[120px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title={experienceSection.title} />

        <div className="grid md:grid-cols-2 gap-16 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-md bg-primary/10 text-primary">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-semibold">{experienceSection.experienceLabel}</h3>
            </div>
            <Timeline items={experience} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-md bg-primary/10 text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-semibold">{experienceSection.educationLabel}</h3>
            </div>
            <Timeline items={education} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
