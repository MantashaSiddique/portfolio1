import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { education } from "../mock";

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-16 display text-center">
          Academic <span className="text-primary">Background</span>
        </h2>
        
        <div className="space-y-12">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-primary/20 hover:border-primary transition-colors"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
              
              <div className="bg-card/30 p-8 rounded-2xl border border-border hover:border-primary/20 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{edu.school}</h3>
                    <div className="flex items-center gap-4 mt-2 text-muted-foreground text-sm font-medium">
                      <span className="flex items-center gap-1"><MapPin size={14} /> {edu.location}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {edu.period}</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary font-bold text-sm">
                    <GraduationCap size={18} />
                    {edu.degree}
                  </div>
                </div>

                <ul className="space-y-3">
                  {edu.notes.map((note, j) => (
                    <li key={j} className="flex gap-3 text-muted-foreground text-sm">
                      <span className="text-primary mt-1">▹</span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
