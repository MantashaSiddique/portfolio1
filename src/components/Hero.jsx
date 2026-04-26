import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronRight } from "lucide-react";
import { profile } from "../mock";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 radial-fade pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6 uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              {profile.availability.replace("_", " ")}
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
              I'm <span className="text-grad">{profile.name}</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed font-medium">
              {profile.role} <span className="text-primary">·</span> {profile.subRole}
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#projects"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90 transition-all hover:gap-3 shadow-lg shadow-primary/20"
              >
                View Projects <ChevronRight size={18} />
              </a>
              <div className="flex items-center gap-2">
                {[
                  { icon: <Github size={20} />, href: profile.github },
                  { icon: <Linkedin size={20} />, href: profile.linkedin },
                  { icon: <Mail size={20} />, href: `mailto:${profile.email}` },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all text-muted-foreground hover:text-primary"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="code-block w-full max-w-lg grain relative">
              <div className="flex items-center gap-1.5 px-4 py-2 border-b border-border bg-background/50">
                <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-primary/50" />
                <span className="text-[10px] mono text-muted-foreground ml-2 opacity-50 uppercase tracking-widest">
                  Developer.js
                </span>
              </div>
              <pre className="mono text-xs md:text-sm p-4 overflow-x-auto">
                <code>
                  <span className="token-k">const</span> <span className="token-n">developer</span> = {"{"}
                  {"\n"}  name: <span className="token-s">"{profile.name}"</span>,
                  {"\n"}  status: <span className="token-s">"building_awesome_shit"</span>,
                  {"\n"}  focus: [<span className="token-s">"MERN"</span>, <span className="token-s">"Java"</span>, <span className="token-s">"AI"</span>],
                  {"\n"}  motto: <span className="token-s">"Clean code, clean life."</span>
                  {"\n"}{"}"};
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
