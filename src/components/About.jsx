import React from "react";
import { motion } from "framer-motion";
import { aboutLong, stats } from "../mock";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 display">
              Establishing the <span className="text-primary">Context</span>
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              {aboutLong.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-border bg-card/30 hover:border-primary/30 transition-all group"
              >
                <div className="text-3xl font-bold text-primary mb-1 group-hover:scale-110 transition-transform origin-left">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
            <div className="col-span-2 p-6 rounded-xl border border-dashed border-border flex items-center justify-center text-center">
              <p className="text-sm text-muted-foreground italic">
                "Code is like humor. When you have to explain it, it’s bad."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
