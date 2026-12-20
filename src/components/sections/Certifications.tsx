"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, ExternalLink, type LucideIcon } from "lucide-react";
import { FaJava, FaAws } from "react-icons/fa";
import { SiCisco, SiMongodb, SiSpring } from "react-icons/si";
import type { IconType } from "react-icons";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalLink as SafeLink } from "@/components/ui/ExternalLink";
import { certifications, certificationsSection, type Certification } from "@/data/content";

const issuerIcons: Record<Certification["icon"], IconType | LucideIcon> = {
  java: FaJava,
  cloud: Cloud,
  aws: FaAws,
  cisco: SiCisco,
  mongodb: SiMongodb,
  spring: SiSpring,
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 md:px-8 border-b border-border/40 bg-zinc-50/50 dark:bg-black/50 overflow-hidden relative">
      <div className="absolute right-0 bottom-0 -z-10 m-auto h-[200px] w-[500px] rounded-full bg-[#44FE54]/10 opacity-30 blur-[100px]"></div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading title={certificationsSection.title} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const Icon = issuerIcons[cert.icon];
            const card = (
              <Card className="h-full bg-background/50 backdrop-blur-sm border-border/50 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 relative overflow-hidden group-hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-start justify-between">
                    <div className="p-2.5 rounded-md bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" aria-hidden />
                    </div>
                    {cert.link && (
                      <ExternalLink className="h-5 w-5 text-muted-foreground opacity-60 group-hover:opacity-100 transition-opacity group-hover:text-primary" />
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-lg mb-1.5 group-hover:text-primary transition-colors">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {cert.link ? cert.issuer : `Issued by ${cert.issuer}`}
                    {cert.date ? ` · ${cert.date}` : ""}
                  </p>
                </CardContent>
              </Card>
            );
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              >
                {cert.link ? (
                  <SafeLink
                    href={cert.link}
                    aria-label={`${cert.title} — ${certificationsSection.linkLabel}`}
                    className="group block h-full"
                  >
                    {card}
                  </SafeLink>
                ) : (
                  <div className="group h-full">{card}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
