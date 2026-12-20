"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, ExternalLink } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Certifications() {
  const certifications = [
    {
      title: "Java SE 17 Developer",
      issuer: "Oracle",
      link: "#"
    },
    {
      title: "Spring Framework Specialist",
      issuer: "Pivotal / VMware",
      link: "#"
    },
    {
      title: "MongoDB Associate",
      issuer: "MongoDB",
      link: "#"
    },
    {
      title: "Linux Essentials",
      issuer: "LPI",
      link: "#"
    },
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      link: "#"
    }
  ];

  return (
    <section id="certifications" className="py-24 px-4 md:px-8 border-b border-border/40 bg-zinc-50/50 dark:bg-black/50 overflow-hidden relative">
      <div className="absolute right-0 bottom-0 -z-10 m-auto h-[200px] w-[500px] rounded-full bg-[#44FE54]/10 opacity-30 blur-[100px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Certifications" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="group block h-full">
                <Card className="h-full bg-background/50 backdrop-blur-sm border-border/50 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 relative overflow-hidden group-hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-start justify-between">
                      <div className="p-2.5 rounded-md bg-primary/10 text-primary">
                        <Award className="h-6 w-6" />
                      </div>
                      <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity group-hover:text-primary" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <h3 className="font-semibold text-lg mb-1.5 group-hover:text-primary transition-colors">{cert.title}</h3>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  </CardContent>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
