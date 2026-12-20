"use client";

import { motion } from "framer-motion";
import { FileText, Download, ExternalLink as ExternalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { documents } from "@/data/content";

export default function Documents() {
  return (
    <section id="documents" className="py-24 px-4 md:px-8 border-b border-border/40 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title={documents.title} />
        <p className="text-center text-muted-foreground max-w-3xl mx-auto -mt-8 mb-12">
          {documents.note}
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {documents.items.map((doc, index) => (
            <motion.div
              key={doc.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col rounded-xl border border-border/60 bg-background/50 p-6 hover:border-[#44FE54]/60 transition-colors"
            >
              <div className="mb-4 w-fit rounded-md bg-primary/10 p-2.5 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{doc.title}</h3>
              <p className="text-sm text-muted-foreground flex-grow">{doc.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="sm" className="font-medium">
                  <ExternalLink href={doc.href}>
                    <ExternalIcon className="mr-2 h-4 w-4" />
                    Open
                  </ExternalLink>
                </Button>
                <Button asChild size="sm" variant="outline" className="font-medium">
                  <a href={doc.href} download={doc.filename}>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
