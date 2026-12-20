"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Resume() {
  const education = [
    {
      title: "GLSID Engineering Cycle",
      institution: "ENSET Mohammedia",
      date: "2024 - Present",
      description:
        "Software Engineering and Distributed Systems. Relevant coursework: Advanced Java, Spring Boot, DevOps, Cloud Computing.",
    },
    {
      title: "DUT in Computer Science",
      institution: "EST Laâyoune",
      date: "2021 - 2023",
      description:
        "Foundation in computer science, databases, and programming.",
    },
    {
      title: "International Baccalaureate in Science (Physics and Chemistry)",
      institution: "Lycée Sidi Moussa - Sidi Moussa Elhamri, Taroudant",
      date: "2021",
      description: "Baccalaureate focused on physics and chemistry.",
    },
  ];

  const experience = [
    {
      title: "AI & Fullstack Developer Intern",
      company: "Imperial Technologies",
      date: "Summer 2025",
      description:
        "Developed a Python-based motion detection system with real-time image processing. Created a React dashboard for monitoring.",
    },
    {
      title: "Fullstack Developer Intern",
      company: "ITIC Solution",
      date: "Spring 2023",
      description:
        "Built a secure REST API using Spring Boot and Angular. Managed MySQL databases and generated reports with JasperReports.",
    },
    {
      title: "Accounting Trainee",
      company: "Frères Phytosanitaires",
      date: "Summer 2022",
      description:
        "Gained insights into business operations, financial tracking, and enterprise resource management.",
    },
  ];

  return (
    <section
      id="resume"
      className="py-24 px-4 md:px-8 border-b border-border/40 relative"
    >
      <div className="absolute left-0 top-1/2 -z-10 m-auto h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#44FE54]/10 opacity-20 blur-[120px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Resume" />

        <div className="grid md:grid-cols-2 gap-16 md:gap-8">
          {/* Experience Column */}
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
              <h3 className="text-2xl font-semibold">Experience</h3>
            </div>

            <div className="space-y-10 border-l-2 border-border/50 ml-3 pl-8 relative">
              {experience.map((exp, index) => (
                <div key={index} className="relative">
                  <span className="absolute -left-[42px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-background"></span>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xl font-medium">{exp.title}</h4>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-1">
                      <span className="font-semibold text-foreground">
                        {exp.company}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="flex items-center gap-1 w-full sm:w-auto">
                        <Calendar className="h-3 w-3" /> {exp.date}
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Column */}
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
              <h3 className="text-2xl font-semibold">Education</h3>
            </div>

            <div className="space-y-10 border-l-2 border-border/50 ml-3 pl-8 relative">
              {education.map((edu, index) => (
                <div key={index} className="relative">
                  <span className="absolute -left-[42px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-background"></span>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xl font-medium">{edu.title}</h4>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-1">
                      <span className="font-semibold text-foreground">
                        {edu.institution}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="flex items-center gap-1 w-full sm:w-auto">
                        <Calendar className="h-3 w-3" /> {edu.date}
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
