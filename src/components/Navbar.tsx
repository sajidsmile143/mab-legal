"use client";

import { useState, useEffect } from "react";
import { Scale, Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass-panel py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Scale className="w-8 h-8 text-legal-gold" />
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold tracking-tight text-white leading-none">
                MUHAMMAD AJMAL BHATTI
              </span>
              <span className="text-[9px] uppercase tracking-[0.12em] text-legal-gold font-sans font-medium">
                Advocate High Court & Judicial Instructor
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Home", "About", "Practice Areas", "Overseas Clients", "Testimonials", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-sm font-medium text-white/80 hover:text-legal-gold transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="https://wa.me/923017683233?text=Assalamualaikum%2C%20I%20want%20to%20discuss%20my%20legal%20matter%20in%20Pakistan.%20Please%20guide%20me%20about%20the%20process."
              className="bg-legal-gold hover:bg-legal-gold-muted text-legal-navy px-6 py-2 rounded-full font-bold text-sm transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Book Consultation
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-t border-white/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {["Home", "About", "Practice Areas", "Overseas Clients", "Testimonials", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="block text-lg font-medium text-white/90"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a
                href="https://wa.me/923017683233?text=Assalamualaikum%2C%20I%20want%20to%20discuss%20my%20legal%20matter%20in%20Pakistan.%20Please%20guide%20me%20about%20the%20process."
                className="block w-full text-center bg-legal-gold text-legal-navy px-6 py-3 rounded-full font-bold"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
