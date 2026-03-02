"use client";

import { motion } from "motion/react";
import { Project } from "@/types";

const glowMap: Record<string, string> = {
  blue: "0 0 30px rgba(59, 130, 246, 0.3)",
  purple: "0 0 30px rgba(139, 92, 246, 0.3)",
  cyan: "0 0 30px rgba(6, 182, 212, 0.3)",
  pink: "0 0 30px rgba(236, 72, 153, 0.3)",
  green: "0 0 30px rgba(16, 185, 129, 0.3)",
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{
        y: -5,
        boxShadow: glowMap[project.accentColor],
      }}
      className="group relative overflow-hidden rounded-2xl border border-foreground/5 bg-bg-card transition-colors hover:bg-bg-card-hover"
    >
      {/* Gradient top bar */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${project.gradient}`}
      />

      <div className="p-6">
        {/* Title & tagline */}
        <h3 className="mb-1 text-xl font-bold text-foreground">
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-foreground/50">{project.tagline}</p>

        {/* Description */}
        <p className="mb-5 text-sm leading-relaxed text-foreground/70">
          {project.description}
        </p>

        {/* Platform badges */}
        <div className="mb-4 flex flex-wrap gap-2">
          {project.platforms.map((platform) => (
            <span
              key={platform}
              className="rounded-full bg-foreground/5 px-3 py-1 text-xs text-foreground/60"
            >
              {platform}
            </span>
          ))}
        </div>

        {/* Tech pills */}
        <div className="mb-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-foreground/5 px-2 py-1 font-mono text-xs text-foreground/50"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        <ul className="mb-5 space-y-1.5">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm text-foreground/60"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Link */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-sm font-medium bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent transition-opacity hover:opacity-80`}
        >
          Visit project
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
            />
          </svg>
        </a>
      </div>
    </motion.div>
  );
}
