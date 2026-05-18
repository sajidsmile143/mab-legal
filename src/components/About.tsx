"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, Users2 } from "lucide-react";

export default function About() {
  const highlights = [
    {
      title: "Integrity First",
      desc: "Honest legal advice with no hidden agendas. We tell you the truth about your case.",
      icon: CheckCircle2,
    },
    {
      title: "Proven Results",
      desc: "Over 12 years of successful litigation in High Courts and Civil Courts.",
      icon: Award,
    },
    {
      title: "Client Centric",
      desc: "Every strategy is tailored to the specific needs of the individual or family.",
      icon: Users2,
    },
  ];

  return (
    <section id="about" className="py-24 bg-legal-navy/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden aspect-video lg:aspect-square bg-white/5 border border-white/10 p-2"
          >
             <div className="w-full h-full bg-neutral-900 rounded-[1.8rem] flex items-center justify-center p-12 text-center">
                <div>
                  <div className="text-4xl md:text-6xl font-serif font-bold text-legal-gold mb-4">Integrity.</div>
                  <div className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Dedication.</div>
                  <div className="text-2xl md:text-4xl font-serif font-bold text-white/50">Advocacy.</div>
                </div>
             </div>
             {/* Decorative gold blur */}
             <div className="absolute -top-12 -right-12 w-48 h-48 bg-legal-gold/20 rounded-full blur-3xl" />
          </motion.div>

          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              A Legacy of <span className="text-legal-gold">Justice</span>
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed">
              MUHAMMAD AJMAL BHATTI is an esteemed Advocate of the High Court, known for his relentless dedication to justice. With a deep understanding of the Pakistani legal system, he provides strategic defense and consultancy that protects the rights of his clients locally and worldwide.
            </p>

            <div className="grid gap-6">
              {highlights.map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-legal-gold/10 flex items-center justify-center text-legal-gold flex-shrink-0">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
