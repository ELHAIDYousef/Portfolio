"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups, skillsSection } from "@/data/content";

function initials(name: string) {
  return name.replace(/[^A-Za-z0-9]/g, "").substring(0, 2).toUpperCase();
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 md:px-8 border-b border-border/40 bg-zinc-50/50 dark:bg-black/50 relative overflow-hidden">
      <div className="absolute right-0 top-1/4 -z-10 m-auto h-[300px] w-[300px] rounded-full bg-[#44FE54]/10 opacity-20 blur-[100px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title={skillsSection.title} />

        <div className="space-y-12">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-sm uppercase tracking-wider text-[#44FE54] mb-4">
                {group.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {group.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
                    className="group flex flex-col items-center justify-center p-4 bg-background/50 backdrop-blur-sm border border-border/60 rounded-xl hover:border-[#44FE54] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(68,254,84,0.3)] min-h-[110px]"
                  >
                    <div className="h-12 w-12 mb-3 relative flex items-center justify-center rounded-lg bg-secondary border border-border/50 group-hover:border-[#44FE54]/50 group-hover:bg-[#44FE54]/5 transition-colors">
                      {skill.icon ? (
                        <img
                          src={skill.icon}
                          alt=""
                          width={32}
                          height={32}
                          loading="lazy"
                          className="max-h-8 max-w-8 object-contain"
                        />
                      ) : (
                        <span aria-hidden="true" className="text-[#44FE54] font-bold text-lg">
                          {initials(skill.name)}
                        </span>
                      )}
                    </div>
                    <span className="font-semibold text-sm text-foreground group-hover:text-[#44FE54] transition-colors text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
