"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do I need to visit Pakistan for my case?",
    answer: "No, in most civil, family, and property matters, you can provide a Power of Attorney (POA) attested by the Pakistan Embassy/Consulate. We can then handle all court proceedings on your behalf.",
  },
  {
    question: "How do I get updates on my case status?",
    answer: "We provide regular updates via WhatsApp, email, and scheduled video calls. You will receive scanned copies of court orders and evidence of filings.",
  },
  {
    question: "What legal documents are required for Overseas Pakistanis?",
    answer: "Generally, a specialized Power of Attorney, copies of NICOP/Passport, and relevant evidence related to the property or family matter are required.",
  },
  {
    question: "Is my personal information kept confidential?",
    answer: "Client confidentiality is our highest priority. All shared documents and discussions are protected under attorney-client privilege.",
  },
  {
    question: "What are your professional fees?",
    answer: "Our fees depend on the complexity and jurisdiction of the case. We offer a transparent fee structure after the initial consultation, with no hidden costs.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Frequently Asked <span className="text-legal-gold">Questions</span></h2>
          <p className="text-white/50">Everything you need to know about our legal process and remote services.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-panel rounded-2xl overflow-hidden border-white/5">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-white pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-legal-gold flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-legal-gold flex-shrink-0" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-white/60 leading-relaxed border-t border-white/5 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
