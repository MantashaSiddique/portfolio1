import React from "react";
import { Terminal, Github, Linkedin, Heart } from "lucide-react";
import { profile } from "../mock";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-border bg-background/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight opacity-80">
            <Terminal className="text-primary w-5 h-5" />
            <span className="mono text-sm">
              <span className="text-primary">{profile.name.split(" ")[0].toLowerCase()}</span>.dev
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Github</a>
            <span className="opacity-30">/</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
            <span className="opacity-30">/</span>
            <a href={`mailto:${profile.email}`} className="hover:text-primary transition-colors">Email</a>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
            © {new Date().getFullYear()} <span className="text-primary">·</span> Built with <Heart size={12} className="text-destructive inline" /> by {profile.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
