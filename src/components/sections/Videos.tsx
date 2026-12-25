"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { videos, videosSection } from "@/data/content";

export default function Videos() {
  return (
    <section id="videos" className="py-24 px-4 md:px-8 border-b border-border/40 bg-zinc-50/50 dark:bg-black/50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title={videosSection.title} />

        <div className="grid md:grid-cols-2 gap-8">
          {videosSection.items.map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <VideoEmbed video={videos[item.key]} title={item.title} />
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
