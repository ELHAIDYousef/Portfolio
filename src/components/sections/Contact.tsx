"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { buildMailto } from "@/lib/mailto";
import { contact, profile } from "@/data/content";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "");
    // Every value is encoded inside buildMailto (blocks mailto field injection).
    window.location.href = buildMailto(profile.email, {
      name: field("name"),
      email: field("email"),
      subject: field("subject"),
      message: field("message"),
    });
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 relative overflow-hidden">
      {/* Blueprint grid background */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-50"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <SectionHeading title={contact.title} />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed mt-[-2rem]"
          >
            {contact.intro}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium text-muted-foreground text-sm">Email</h4>
                  <a href={`mailto:${profile.email}`} className="text-foreground hover:text-primary font-medium text-lg transition-colors break-all">{profile.email}</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium text-muted-foreground text-sm">Phone</h4>
                  <p className="text-foreground font-medium text-lg">{profile.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium text-muted-foreground text-sm">Location</h4>
                  <p className="text-foreground font-medium text-lg">{profile.location}</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border/50">
              <h4 className="font-medium text-muted-foreground mb-4">Connect with me</h4>
              <div className="flex gap-4">
                <ExternalLink href={profile.github} className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center hover:bg-[#44FE54] hover:text-black transition-all hover:-translate-y-1 hover:shadow-lg">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </ExternalLink>
                <ExternalLink href={profile.linkedin} className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0A66C2]/20">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </ExternalLink>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <Card className="bg-background/80 backdrop-blur-md border border-border/50 shadow-xl shadow-primary/5">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2 col-span-2 sm:col-span-1">
                      <label htmlFor="name" className="text-sm font-medium">Name</label>
                      <Input id="name" name="name" autoComplete="name" placeholder="John Doe" className="bg-background/50 border-border/50 focus-visible:ring-primary/50" required />
                    </div>
                    <div className="space-y-2 col-span-2 sm:col-span-1">
                      <label htmlFor="email" className="text-sm font-medium">Email</label>
                      <Input id="email" name="email" autoComplete="email" type="email" placeholder="john@example.com" className="bg-background/50 border-border/50 focus-visible:ring-primary/50" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                    <Input id="subject" name="subject" placeholder="How can I help you?" className="bg-background/50 border-border/50 focus-visible:ring-primary/50" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <Textarea 
                      id="message" name="message"
                      placeholder="Your message details..." 
                      className="min-h-[150px] bg-background/50 border-border/50 focus-visible:ring-primary/50 resize-y" 
                      required 
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full sm:w-auto font-medium">
                    <Send className="mr-2 h-4 w-4" />
                    {contact.submitLabel}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
