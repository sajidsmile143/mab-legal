"use client";

import { motion } from "framer-motion";
import { Gavel, Users, Home, ShieldAlert, Landmark, Briefcase } from "lucide-react";

const practices = [
  {
    title: "Civil Law",
    description: "Expert handling of property disputes, contract litigation, and compensation claims.",
    icon: Landmark,
  },
  {
    title: "Criminal Law",
    description: "Robust defense strategies and representation in High Court and session trial matters.",
    icon: Gavel,
  },
  {
    title: "Family Law",
    description: "Empathetic solutions for divorce, child custody, guardianship, and inheritance cases.",
    icon: Users,
  },
  {
    title: "Revenue Matters",
    description: "Navigating complex land revenue records, registration, and tax-related legalities.",
    icon: Home,
  },
  {
    title: "Overseas Services",
    description: "Remote legal assistance for Pakistanis living abroad. We manage your cases locally.",
    icon: ShieldAlert,
  },
  {
    title: "Corporate Law",
    description: "Business registration, compliance, and drafting secure legal agreements.",
    icon: Briefcase,
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Areas of <span className="text-legal-gold">Expertise</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-1 w-24 bg-legal-gold mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map((practice, index) => (
            <motion.div
              key={practice.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-8 rounded-2xl group hover:border-legal-gold/50 transition-all cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-legal-gold/10 flex items-center justify-center text-legal-gold mb-6 group-hover:bg-legal-gold group-hover:text-legal-navy transition-all duration-300">
                <practice.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{practice.title}</h3>
              <p className="text-white/60 leading-relaxed text-sm">
                {practice.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
