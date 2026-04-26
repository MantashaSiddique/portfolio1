import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2, Mail, Phone, MapPin } from "lucide-react";
import { profile, submitMessageMock } from "../mock";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle, loading, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    await submitMessageMock(data);
    setStatus("success");
    e.target.reset();
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 display tracking-tight">
              Ready to <span className="text-primary">Collaborate?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md leading-relaxed">
              Have a project in mind or just want to say hi? My inbox is always open. Let's build something meaningful.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Mail />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: <Phone />, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
                { icon: <MapPin />, label: "Location", value: profile.location, href: "#" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="p-4 rounded-xl border border-border bg-card text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1">
                      {item.label}
                    </div>
                    <a href={item.href} className="text-lg font-medium hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-3xl border border-border bg-card/40 backdrop-blur-sm relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Name</label>
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email</label>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Message</label>
                <textarea
                  required
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                ></textarea>
              </div>
              
              <button
                disabled={status !== "idle"}
                type="submit"
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  status === "success" 
                  ? "bg-emerald-500 text-white" 
                  : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
                }`}
              >
                {status === "loading" && <Loader2 className="animate-spin" size={20} />}
                {status === "success" && <CheckCircle size={20} />}
                {status === "idle" && <Send size={20} />}
                {status === "success" ? "Message Received!" : status === "loading" ? "Sending..." : "Dispatch Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
