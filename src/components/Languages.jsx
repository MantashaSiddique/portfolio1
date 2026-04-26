import React from "react";
import { motion } from "framer-motion";
import { languages } from "../mock";

export default function Languages() {
  return (
    <section id="languages" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 display text-center">
          Languages I <span className="text-primary">Speak</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card lift group relative overflow-hidden"
            >
              {/* Background Glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl pointer-events-none"
                style={{ backgroundColor: lang.color }}
              />
              
              <div className="flex items-center gap-4 mb-6">
                <img src={lang.logo} alt={lang.name} className="w-10 h-10 object-contain" />
                <div>
                  <h3 className="font-bold text-lg">{lang.name}</h3>
                  <p className="text-xs text-muted-foreground">{lang.years} years exp.</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6 h-12 line-clamp-2">
                {lang.tagline}
              </p>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                  <span>Proficiency</span>
                  <span className="text-primary">{lang.proficiency}%</span>
                </div>
                <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 + 0.5 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
