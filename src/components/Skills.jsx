import React from "react";
import { motion } from "framer-motion";
import { stack } from "../mock";

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 display text-center">
          Technical <span className="text-primary">Ecosystem</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {Object.entries(stack).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary/70 mb-4 border-b border-border pb-2">
                {category}
              </h3>
              
              <div className="flex flex-wrap gap-4">
                {items.map((skill, j) => {
                  if (typeof skill === 'string') {
                    return (
                      <span key={j} className="px-3 py-1 rounded-md bg-secondary/50 border border-border text-xs font-medium">
                        {skill}
                      </span>
                    );
                  }
                  return (
                    <div key={j} className="flex flex-col items-center gap-2 group">
                      <div className="p-3 rounded-lg bg-card border border-border group-hover:border-primary/50 group-hover:shadow-lg group-hover:shadow-primary/5 transition-all">
                        <img src={skill.icon} alt={skill.name} className="w-8 h-8 grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <span className="text-[10px] text-muted-foreground font-medium">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
