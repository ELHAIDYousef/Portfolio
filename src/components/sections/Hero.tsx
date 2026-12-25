"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Terminal, Download } from "lucide-react";
import { profile, hero, videos, docs } from "@/data/content";
import { VideoEmbed } from "@/components/ui/VideoEmbed";

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const role = profile.roles[roleIndex % profile.roles.length];
    const fullyTyped = !isDeleting && text === role;
    const fullyDeleted = isDeleting && text === "";

    let delay = isDeleting ? 45 : 90;
    if (fullyTyped) delay = 1800; // pause before deleting

    const timer = setTimeout(() => {
      if (fullyTyped) {
        setIsDeleting(true);
      } else if (fullyDeleted) {
        setIsDeleting(false);
        setRoleIndex((n) => (n + 1) % profile.roles.length);
      } else {
        setText(
          isDeleting
            ? role.substring(0, text.length - 1)
            : role.substring(0, text.length + 1),
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden pt-28 pb-16 border-b border-border/40">
      {/* Creative Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        {/* Animated grid */}
        <motion.div
          className="absolute inset-0 z-0 h-[200%] w-[200%] -left-[50%] -top-[50%] bg-[linear-gradient(to_right,#44FE5408_1px,transparent_1px),linear-gradient(to_bottom,#44FE5408_1px,transparent_1px)] bg-[size:40px_40px]"
          animate={{
            transform: ["translateY(0px)", "translateY(40px)"],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "linear",
          }}
          style={{
            transformOrigin: "top left",
            perspective: "1000px",
            rotateX: "60deg",
          }}
        />

        {/* Glowing orbs */}
        <motion.div
          animate={{
            y: [-20, 20, -20],
            x: [-20, 20, -20],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[10%] top-[20%] h-[300px] w-[300px] rounded-full bg-[#44FE54] opacity-20 blur-[120px]"
        />
        <motion.div
          animate={{
            y: [30, -30, 30],
            x: [30, -30, 30],
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute right-[10%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-[#3aa245] opacity-20 blur-[150px]"
        />
      </div>

      <div className="z-10 flex flex-col items-center text-center px-4 max-w-4xl relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 inline-flex items-center rounded-full border border-[#44FE54]/40 bg-[#44FE54]/10 px-5 py-2.5 text-base md:text-lg lg:text-xl font-medium text-[#44FE54] shadow-[0_0_20px_rgba(68,254,84,0.2)] backdrop-blur-sm"
        >
          <Terminal className="mr-3 h-5 w-5 md:h-6 md:w-6" />
          <span>{`System.out.println("Hello, World!");`}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-[#44FE54] drop-shadow-xl mb-4"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          aria-label="Full Stack Developer"
          className="h-10 mb-3 text-2xl sm:text-4xl font-semibold text-[#44FE54] flex items-center justify-center"
        >
          <span aria-hidden="true">
            {text}
            <span className="inline-block animate-pulse font-light opacity-80 ml-0.5 drop-shadow-[0_0_10px_rgba(68,254,84,0.8)]">
              |
            </span>
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mb-8 text-sm sm:text-xl font-mono text-zinc-300 flex items-center justify-center tracking-wide"
        >
          <span>&gt; {profile.subtitle}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-2xl mb-10"
        >
          <VideoEmbed video={videos.hyperdocTour} title={hero.tourTitle} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button
            size="lg"
            className="font-mono text-base px-8 h-14 bg-[#44FE54] text-black hover:bg-white transition-all duration-300 shadow-[0_0_25px_rgba(68,254,84,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] hover:-translate-y-1"
            onClick={() => {
              document
                .getElementById("job-offer")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Terminal className="mr-3 h-5 w-5" />
            {hero.jobButton}
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="font-mono text-base px-8 h-14 border-[#44FE54]/50 text-[#44FE54] bg-transparent hover:bg-[#44FE54]/10 hover:text-[#44FE54]"
          >
            <a href={docs.resume} target="_blank" rel="noopener noreferrer">
              <Download className="mr-3 h-5 w-5" />
              {hero.resumeButton}
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
