"use client";

import AnimatedText from "./AnimatedText";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/projects";

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl">
      <AnimatedText
        text="Projects"
        as="h2"
        className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl"
      />
      <p className="mb-12 max-w-2xl text-foreground/50">
        AI-powered tools designed for the Korean expat and language learning
        community.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
