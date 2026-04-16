"use client";

import { motion } from "framer-motion";
import { Globe2, MessageSquare, FileCheck2, PlaneLanding } from "lucide-react";

export default function Overseas() {
  const benefits = [
    {
      title: "Remote Representation",
      desc: "Full legal power to act on your behalf in any court in Punjab.",
      icon: PlaneLanding,
    },
    {
      title: "Digital Transparency",
      desc: "Real-time case updates via WhatsApp, Email, and Video Calls.",
      icon: MessageSquare,
    },
    {
      title: "Document Management",
      desc: "Secure handling of power of attorney and overseas attestations.",
      icon: FileCheck2,
    },
  ];

  return (
    <section id="overseas-clients" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel p-12 md:p-16 rounded-[40px] border-legal-gold/20 flex flex-col lg:flex-row items-center gap-16 backdrop-blur-xl">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Specifically for <span className="text-legal-gold">Overseas Pakistanis</span>
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed">
              Managing legal matters from abroad can be stressful. We ensure you don’t have to fly back for every hearing. Reach us from anywhere in the world and protect your interests in Pakistan.
            </p>
            
            <div className="space-y-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-legal-gold/20 flex items-center justify-center text-legal-gold">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{benefit.title}</h4>
                    <p className="text-white/50 text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative flex justify-center">
            <motion.div
              initial={{ rotate: -10, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative w-full aspect-square max-w-[400px]"
            >
              <div className="absolute inset-0 bg-legal-gold opacity-10 rounded-full blur-[80px]" />
              <div className="w-full h-full glass-panel rounded-full flex items-center justify-center border-legal-gold/30">
                <Globe2 className="w-48 h-48 text-legal-gold/20 animate-pulse" />
                <div className="absolute flex flex-col items-center">
                   <div className="text-6xl font-serif font-bold text-legal-gold">Global</div>
                   <div className="text-sm tracking-widest uppercase font-bold text-white/60">Service Access</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
