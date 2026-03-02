"use client";

import { motion } from "motion/react";
import AnimatedText from "./AnimatedText";

const techCategories = [
  {
    category: "Languages",
    items: ["TypeScript", "Python", "Go", "Swift", "Kotlin", "Dart"],
  },
  {
    category: "Frameworks",
    items: ["Next.js", "React Native", "Flutter", "Node.js", "FastAPI"],
  },
  {
    category: "AI & APIs",
    items: ["Claude AI", "GPT-4", "LangChain", "Whisper API", "Maps API"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Supabase", "Firebase", "Redis"],
  },
  {
    category: "Platforms",
    items: ["Vercel", "AWS", "App Store", "Google Play"],
  },
];

export default function TechStack() {
  return (
    <div className="mx-auto max-w-6xl">
      <AnimatedText
        text="Tech Stack"
        as="h2"
        className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl"
      />
      <p className="mb-12 max-w-2xl text-foreground/50">
        The tools and technologies powering our products.
      </p>

      <div className="space-y-10">
        {techCategories.map((cat, catIdx) => (
          <div key={cat.category}>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-foreground/40">
              {cat.category}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {cat.items.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.3,
                    delay: catIdx * 0.1 + i * 0.05,
                    ease: "easeOut",
                  }}
                  className="rounded-xl border border-foreground/5 bg-bg-card px-4 py-3 text-center text-sm font-medium text-foreground/70 transition-colors hover:border-foreground/10 hover:bg-bg-card-hover hover:text-foreground/90"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
