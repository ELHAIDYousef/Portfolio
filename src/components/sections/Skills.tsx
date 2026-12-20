"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Merged list of languages and technologies
// User will provide these images in public/images/icon/
const skills = [
  { name: "Java/JEE", icon: "/images/icon/java.png" },
  { name: "PHP", icon: "/images/icon/php.png" },
  { name: "Python", icon: "/images/icon/python.png" },
  { name: "C/C++", icon: "/images/icon/cpp.png" },
  { name: "JavaScript", icon: "/images/icon/javascript.png" },
  { name: "SQL", icon: "/images/icon/sql.png" },
  { name: "HTML", icon: "/images/icon/html.png" }, // Added based on reference html.png
  { name: "CSS", icon: "/images/icon/css.png" },
  { name: "Spring Boot", icon: "/images/icon/spring.png" },
  { name: "Laravel", icon: "/images/icon/Laravel.png" },
  { name: "React", icon: "/images/icon/React.png" },
  { name: "Angular", icon: "/images/icon/Angular.png" },
  { name: "Docker", icon: "/images/icon/Docker.png" },
  { name: "AWS", icon: "/images/icon/AWS.png" },
  { name: "Linux", icon: "/images/icon/Linux.png" },
  { name: "MongoDB", icon: "/images/icon/MongoDB.png" },
  { name: "Git", icon: "/images/icon/Git.png" }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 md:px-8 border-b border-border/40 bg-zinc-50/50 dark:bg-black/50 relative overflow-hidden">
      {/* Background motif */}
      <div className="absolute right-0 top-1/4 -z-10 m-auto h-[300px] w-[300px] rounded-full bg-[#44FE54]/10 opacity-20 blur-[100px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Technical Skills" />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 6) * 0.1 }}
              className="group flex flex-col items-center justify-center p-6 bg-background/50 backdrop-blur-sm border border-border/60 rounded-xl hover:border-[#44FE54] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(68,254,84,0.3)] min-h-[140px]"
            >
              <div className="h-14 w-14 mb-4 relative flex items-center justify-center filter group-hover:drop-shadow-[0_0_8px_rgba(68,254,84,0.6)] transition-all duration-300">
                {/* Fallback box if icon is missing */}
                <div className="absolute inset-0 bg-secondary rounded-lg -z-10 border border-border/50 group-hover:border-[#44FE54]/50 group-hover:bg-[#44FE54]/5 transition-colors"></div>

                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  className="max-h-10 max-w-10 object-contain z-10"
                  onError={(e) => {
                    // Fallback to text initials if image errors out
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const span = document.createElement('span');
                      span.className = "text-[#44FE54] font-bold text-xl";
                      span.innerText = skill.name.substring(0, 2).toUpperCase();
                      parent.appendChild(span);
                    }
                  }}
                />
              </div>
              <h3 className="font-semibold text-sm text-foreground group-hover:text-[#44FE54] transition-colors duration-300 text-center">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
