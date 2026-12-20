"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { linkedin, profile } from "@/data/content";

export default function LinkedInSection() {
  return (
    <section id="linkedin" className="py-24 px-4 md:px-8 border-b border-border/40 relative overflow-hidden">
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
            <ProfilePhoto className="h-16 w-16 text-xl" />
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
              {linkedin.chipsTitle}
            </h4>
            <ul className="flex flex-wrap gap-2">
              {linkedin.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-[#44FE54]/30 bg-[#44FE54]/10 px-3 py-1 text-sm text-[#44FE54]"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
