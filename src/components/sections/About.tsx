"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { about, docs } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 border-b border-border/40 relative overflow-hidden">
      <div className="absolute left-1/4 bottom-0 -z-10 m-auto h-[250px] w-[250px] rounded-full bg-[#44FE54]/10 opacity-30 blur-[80px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title={about.title} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-start"
        >
          <div className="flex justify-center md:justify-start">
            <ProfilePhoto className="h-48 w-48 md:h-64 md:w-64 text-5xl md:text-7xl" />
          </div>

          <div className="flex flex-col gap-6">
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>

            <dl className="grid grid-cols-2 gap-4">
              {about.facts.map((fact) => (
                <div key={fact.label} className="rounded-xl border border-border/60 bg-background/50 p-4">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd className="text-2xl font-bold text-[#44FE54]">{fact.value}</dd>
                  <p className="text-sm text-muted-foreground" aria-hidden="true">{fact.label}</p>
                </div>
              ))}
            </dl>

            <div>
              <Button asChild size="lg" className="font-medium group">
                <a href={docs.resume} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4 transition-transform group-hover:-translate-y-1" />
                  {about.buttonLabel}
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
