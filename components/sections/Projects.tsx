"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { TechChip } from "@/components/ui/TechChip";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import {
  SectionWrapper,
  SectionTitle,
  SectionSubtitle,
} from "@/components/ui/SectionWrapper";
import { projects } from "@/data/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Projects() {
  const reducedMotion = useReducedMotion();
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <SectionWrapper
      id="projects"
      className="flex flex-col items-center justify-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <SectionTitle>Featured Projects</SectionTitle>
          <SectionSubtitle className="mx-auto">
            AI agents, AI products and full-stack applications
          </SectionSubtitle>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
              whileInView={
                reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: reducedMotion ? 0.3 : 0.7,
                delay: reducedMotion ? 0 : index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <Card className="h-full flex flex-col">
                {/* Header with type badge */}
                <div className="p-6 pb-0">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                      {project.type}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {project.title}
                  </h3>

                  {/* Value statement */}
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    {project.value}
                  </p>
                </div>

                {/* Features */}
                <div className="px-6 flex-grow">
                  <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                    Key Features
                  </h4>
                  <ul className="space-y-1.5 mb-4">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <span className="text-accent mt-1.5 text-xs">●</span>
                        <span className="line-clamp-2">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack */}
                <div className="px-6 pb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech, i) => (
                      <TechChip key={tech} label={tech} delay={i * 0.05} />
                    ))}
                    {project.stack.length > 5 && (
                      <span className="text-xs text-text-secondary self-center ml-1">
                        +{project.stack.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6 pt-4 border-t border-white/5 mt-auto">
                  <ProjectLinks links={project.links} />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
