"use client";

import { motion } from "motion/react";

const brandName = "codeflatwhite";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Brand name - character reveal */}
      <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-8xl">
        {brandName.split("").map((char, i) => (
          <motion.span
            key={i}
            className="inline-block bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: i * 0.05,
              ease: "easeOut",
            }}
          >
            {char}
          </motion.span>
        ))}
      </h1>

      {/* Tagline */}
      <motion.p
        className="mb-4 max-w-2xl text-lg text-foreground/60 md:text-xl lg:text-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
      >
        Building AI-powered products for Korean expats & language learners
      </motion.p>

      {/* Subtitle */}
      <motion.p
        className="mb-10 max-w-xl text-sm text-foreground/40 md:text-base"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2, ease: "easeOut" }}
      >
        Crafting beautiful, intelligent tools that bridge language and culture
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        className="flex flex-col gap-4 sm:flex-row"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4, ease: "easeOut" }}
      >
        <a
          href="#projects"
          className="rounded-full bg-gradient-to-r from-accent-blue to-accent-purple px-8 py-3 font-medium text-white transition-shadow hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
        >
          View Projects
        </a>
        <a
          href="#tech"
          className="rounded-full border border-foreground/20 px-8 py-3 font-medium text-foreground/80 transition-colors hover:border-foreground/40 hover:text-foreground"
        >
          Tech Stack
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs text-foreground/30">Scroll</span>
        <motion.div
          className="h-6 w-4 rounded-full border-2 border-foreground/20 p-0.5"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
