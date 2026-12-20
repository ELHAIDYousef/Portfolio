"use client";

import { motion } from "framer-motion";
import { ExternalLink as ExternalIcon, MapPin, Clock, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobOffer } from "@/data/content";

const factIcons = [MapPin, Clock, Banknote];

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-mono text-sm uppercase tracking-wider text-[#44FE54] mb-3">{title}</h4>
      <ul className="space-y-2 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-[#44FE54] font-mono">&gt;</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function JobOffer() {
  return (
    <section id="job-offer" className="py-24 px-4 md:px-8 border-b border-border/40 bg-zinc-50/50 dark:bg-black/50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title={jobOffer.title} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-[#44FE54]/30 bg-background/60 p-6 md:p-8 backdrop-blur-sm"
        >
          <p className="font-mono text-sm text-muted-foreground">{jobOffer.company}</p>
          <h3 className="text-2xl md:text-3xl font-bold mt-1">{jobOffer.role}</h3>

          <ul className="flex flex-wrap gap-3 mt-4">
            {jobOffer.facts.map((fact, i) => {
              const Icon = factIcons[i] ?? Clock;
              return (
                <li
                  key={fact}
                  className="inline-flex items-center gap-2 rounded-full border border-[#44FE54]/30 bg-[#44FE54]/10 px-3 py-1 text-sm text-[#44FE54]"
                >
                  <Icon className="h-4 w-4" />
                  {fact}
                </li>
              );
            })}
          </ul>

          <p className="mt-6 text-muted-foreground">{jobOffer.summary}</p>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <BulletList title={jobOffer.tasksTitle} items={jobOffer.tasks} />
            <BulletList title={jobOffer.requirementsTitle} items={jobOffer.requirements} />
          </div>

          <p className="mt-8 border-l-2 border-[#44FE54] pl-4 text-foreground">{jobOffer.whyFit}</p>

          <div className="mt-8">
            <Button asChild variant="outline" className="border-[#44FE54]/50 text-[#44FE54] bg-transparent hover:bg-[#44FE54]/10 hover:text-[#44FE54]">
              <ExternalLink href={jobOffer.postingUrl}>
                <ExternalIcon className="mr-2 h-4 w-4" />
                {jobOffer.postingLabel}
              </ExternalLink>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-bold mb-6 text-[#44FE54]">{jobOffer.matchTitle}</h3>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-[#44FE54]/10 font-mono text-[#44FE54]">
                <tr>
                  {jobOffer.matchHeaders.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {jobOffer.match.map((row) => (
                  <tr key={row.offer} className="align-top hover:bg-[#44FE54]/5 transition-colors">
                    <th scope="row" className="px-4 py-3 font-medium w-2/5">
                      {row.offer}
                    </th>
                    <td className="px-4 py-3 text-muted-foreground">{row.proof}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
