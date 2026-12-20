"use client";

import { motion } from "framer-motion";
import { Linkedin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { linkedin, profile } from "@/data/content";

export default function LinkedInSection() {
  return (
    <section id="linkedin" className="py-24 px-4 md:px-8 border-b border-border/40 relative">
      <div className="max-w-3xl mx-auto">
        <SectionHeading title={linkedin.title} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-border/60 bg-background/50 p-6 md:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="rounded-md bg-[#0A66C2] p-3 text-white shrink-0">
              <Linkedin className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{profile.name}</h3>
              <p className="text-muted-foreground">{linkedin.headline}</p>
            </div>
          </div>

          <div className="mt-6">
            <Button asChild className="font-medium">
              <ExternalLink href={profile.linkedin}>{linkedin.linkLabel}</ExternalLink>
            </Button>
          </div>

          <div className="mt-8 border-t border-border/50 pt-6">
            <h4 className="font-mono text-sm uppercase tracking-wider text-[#44FE54] mb-3">
              {linkedin.checklistTitle}
            </h4>
            {linkedin.checklist.length > 0 ? (
              <ul className="space-y-2">
                {linkedin.checklist.map((item) => (
                  <li key={item} className="flex gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#44FE54]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{linkedin.emptyChecklist}</p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
