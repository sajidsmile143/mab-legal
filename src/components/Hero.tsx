"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Scale } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-legal-gold/5 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-legal-gold/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-legal-gold/10 border border-legal-gold/20 text-legal-gold mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Trusted Legal Representation</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-[1.1]">
              Resolve Your <span className="gold-gradient-text">Legal Matters</span> In Pakistan.
            </h1>
            
            <p className="text-lg text-white/70 mb-8 max-w-lg leading-relaxed">
              Serving the Pakistani diaspora and local residents with unyielding integrity. Expert advocacy in Civil, Criminal, and Property matters—without the need for your physical presence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/923017683233?text=Assalamualaikum%2C%20I%20want%20to%20discuss%20my%20legal%20matter%20in%20Pakistan.%20Please%20guide%20me%20about%20the%20process."
                className="bg-legal-gold hover:bg-legal-gold-muted text-legal-navy px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-legal-gold/20"
              >
                Start Legal Consultation
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#practice-areas"
                className="px-8 py-4 rounded-xl font-bold text-lg border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                Our Practice Areas
              </a>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
              <div>
                <div className="text-3xl font-serif font-bold text-legal-gold">12+</div>
                <div className="text-xs uppercase tracking-widest text-white/50">Years Exp</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-legal-gold">2000+</div>
                <div className="text-xs uppercase tracking-widest text-white/50">Cases Solved</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-legal-gold">100%</div>
                <div className="text-xs uppercase tracking-widest text-white/50">Confidentiality</div>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[500px] aspect-[4/5]">
              {/* Gold frame decoration */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-legal-gold/30 rounded-3xl -z-10" />
              
              <div className="w-full h-full overflow-hidden rounded-3xl bg-neutral-900 border border-white/10 shadow-2xl">
                <Image
                  src="/bhatti-profile.jpg"
                  alt="Muhammad Ajmal Bhatti"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
              
              {/* Floating Badge */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-legal-navy/80 backdrop-blur-xl p-6 rounded-2xl flex items-center gap-4 shadow-2xl border border-white/10"
              >
                <div className="w-12 h-12 rounded-full bg-legal-gold flex items-center justify-center text-legal-navy shadow-inner">
                  <Scale className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Advocate High Court</div>
                  <div className="text-[10px] text-legal-gold font-bold uppercase tracking-widest">& Judicial Instructor</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
