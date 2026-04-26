import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Code, ArrowUpRight } from "lucide-react";
import { projects } from "../mock";

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-4 display">
              Featured <span className="text-primary">Deployments</span>
            </h2>
            <p className="text-muted-foreground max-w-lg">
              A collection of systems I've built, focusing on performance, scalability and user experience.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="h-1.5 w-12 rounded-full bg-primary" />
            <span className="h-1.5 w-4 rounded-full bg-border" />
            <span className="h-1.5 w-4 rounded-full bg-border" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl border border-border bg-card/40 hover:bg-card hover:border-primary/30 transition-all flex flex-col h-full relative overflow-hidden"
            >
              {/* Project Accent Glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 opacity-[0.03] blur-3xl group-hover:opacity-10 transition-opacity bg-primary`} />
              
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Code size={24} />
                </div>
                <div className="flex gap-2">
                  <a href={project.repo} className="text-muted-foreground hover:text-primary transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.demo} className="text-muted-foreground hover:text-primary transition-colors">
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors flex items-center gap-2">
                  {project.title}
                </h3>
                <p className="text-xs font-semibold text-primary uppercase tracking-widest">{project.subtitle}</p>
              </div>

              <p className="text-sm text-muted-foreground mb-8 flex-grow leading-relaxed">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-border/50">
                {project.stack.slice(0, 4).map((tech, j) => (
                  <span key={j} className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
