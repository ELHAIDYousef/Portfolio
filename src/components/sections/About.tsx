"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, docs } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 border-b border-border/40 relative">
      <div className="absolute left-1/4 bottom-0 -z-10 m-auto h-[250px] w-[250px] rounded-full bg-[#44FE54]/10 opacity-30 blur-[80px]"></div>
      
      <div className="max-w-4xl mx-auto">
        <SectionHeading title={about.title} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-8"
        >
          <div className="max-w-none text-lg leading-relaxed text-muted-foreground">
            <p>{about.text}</p>
          </div>

          <div className="pt-4">
            <Button asChild size="lg" className="font-medium group">
              <a href={docs.resume} target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-0" />
                {about.buttonLabel}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
