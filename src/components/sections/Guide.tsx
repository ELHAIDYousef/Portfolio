"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  FileText,
  Video,
  Linkedin,
  User,
  GitBranch,
  Code2,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { guide, type GuideCard } from "@/data/content";

const icons: Record<GuideCard["icon"], LucideIcon> = {
  briefcase: Briefcase,
  file: FileText,
  video: Video,
  linkedin: Linkedin,
  user: User,
  timeline: GitBranch,
  code: Code2,
  wrench: Wrench,
};

export default function Guide() {
  return (
    <section id="guide" className="py-24 px-4 md:px-8 border-b border-border/40 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title={guide.title} />
        <p className="text-center text-muted-foreground max-w-2xl mx-auto -mt-8 mb-12">
          {guide.intro}
        </p>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4">
          {guide.cards.map((card, index) => {
            const Icon = icons[card.icon];
            return (
              <motion.a
                key={card.href}
                href={card.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
                className="group flex flex-col gap-3 rounded-xl border border-border/60 bg-background/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#44FE54] hover:shadow-[0_10px_30px_-10px_rgba(68,254,84,0.3)]"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-md bg-primary/10 p-2 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-semibold text-base group-hover:text-[#44FE54] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-snug">{card.description}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
