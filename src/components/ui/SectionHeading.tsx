"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="relative mb-16 flex flex-col justify-center items-center py-4">
      {/* Background large transparent text */}
      <span className="absolute text-5xl md:text-8xl lg:text-9xl font-extrabold text-[#44FE54]/5 select-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap z-0 tracking-widest uppercase">
        {title}
      </span>
      
      {/* Foreground actual title with underline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="z-10 relative flex flex-col items-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#44FE54] uppercase">
          {title}
        </h2>
        <div className="h-1 w-24 bg-[#44FE54] rounded-full mt-3"></div>
      </motion.div>
    </div>
  );
}
