"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

interface Testimonial {
  name: string;
  location: string;
  country: string;
  flag: string;
  caseType: string;
  initials: string;
  avatarBg: string;
  text: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "M Shoaib",
      location: "Dallas, Texas",
      country: "USA",
      flag: "🇺🇸",
      caseType: "Property Dispute Resolution",
      initials: "MS",
      avatarBg: "from-amber-600 to-yellow-500",
      text: "Living in the USA, I was extremely worried about my ancestral land in Punjab being illegally encroached. Advocate Ajmal Bhatti handled everything seamlessly through power of attorney. I didn't even have to travel to Pakistan once. Extremely professional and reliable!",
    },
    {
      name: "M Ghais Uddin Ahmad",
      location: "New York",
      country: "USA",
      flag: "🇺🇸",
      caseType: "Real Estate Litigation",
      initials: "GA",
      avatarBg: "from-yellow-600 to-amber-500",
      text: "Outstanding legal representation. He successfully recovered our family's commercial property in Lahore within months. His dedication and deep understanding of land laws are unmatched. He kept us informed at every single court hearing via video calls.",
    },
    {
      name: "M Tariq",
      location: "Toronto",
      country: "Canada",
      flag: "🇨🇦",
      caseType: "Property Stay Order Claim",
      initials: "MT",
      avatarBg: "from-amber-700 to-orange-500",
      text: "Finding an honest, competent lawyer in Pakistan is very difficult when you are living abroad. Mr. Ajmal Bhatti proved that integrity still exists in the profession. He secured a stay order on our disputed property swiftly and protected our investment.",
    },
    {
      name: "Roohi Kamal",
      location: "Chicago, Illinois",
      country: "USA",
      flag: "🇺🇸",
      caseType: "Ancestral Property Claim",
      initials: "RK",
      avatarBg: "from-orange-600 to-yellow-500",
      text: "As a female overseas Pakistani, managing legal battles in Pakistan remotely felt like an impossible task. The team guided me at every step, managed my secure documentation, and ultimately won the case in High Court. Absolutely trustworthy!",
    },
    {
      name: "Omer Naveed",
      location: "Calgary",
      country: "Canada",
      flag: "🇨🇦",
      caseType: "Land Ownership Dispute",
      initials: "ON",
      avatarBg: "from-yellow-500 to-amber-600",
      text: "Extremely professional, direct, and completely transparent with legal costs. They kept me updated with weekly email briefs and WhatsApp audio messages. Outstanding remote service for overseas clients. Five stars all the way!",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive columns calculation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(3);
      }
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-play feature
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex, cardsPerPage]);

  const visibleTestimonials = [];
  for (let i = 0; i < cardsPerPage; i++) {
    const index = (currentIndex + i) % testimonials.length;
    visibleTestimonials.push(testimonials[index]);
  }

  return (
    <section id="testimonials" className="py-24 bg-legal-navy relative overflow-hidden border-b border-white/5">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-legal-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-legal-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-legal-gold/10 border border-legal-gold/30 text-legal-gold text-xs font-semibold uppercase tracking-wider mb-4">
              <Star className="w-3.5 h-3.5 fill-current" />
              Overseas Trust
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              What Our <span className="text-legal-gold">Global Clients</span> Say
            </h2>
            <p className="text-white/60 text-lg max-w-2xl">
              Real feedback from overseas Pakistanis who successfully secured and resolved their domestic property matters with absolute transparency and zero travel hassle.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex gap-3 mt-8 md:mt-0">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/10 hover:border-legal-gold/50 flex items-center justify-center text-white/70 hover:text-legal-gold transition-all duration-300 bg-white/5 hover:bg-white/10"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/10 hover:border-legal-gold/50 flex items-center justify-center text-white/70 hover:text-legal-gold transition-all duration-300 bg-white/5 hover:bg-white/10"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Slider Area */}
        <div className="overflow-hidden py-4 -my-4 min-h-[420px] md:min-h-[380px] lg:min-h-[360px]">
          <motion.div 
            layout
            className="flex gap-6 justify-center"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleTestimonials.map((item) => (
                <motion.div
                  key={item.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9, x: direction * 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: -direction * 50 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 350, 
                    damping: 35,
                    layout: { duration: 0.4 }
                  }}
                  className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0"
                >
                  <div className="glass-panel p-8 rounded-3xl border-white/10 hover:border-legal-gold/30 transition-all duration-500 h-full flex flex-col justify-between group hover:shadow-[0_10px_30px_rgba(197,160,89,0.05)] relative overflow-hidden">
                    {/* Glowing hover accent */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-legal-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div>
                      {/* Header: Stars & Quote Icon */}
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-legal-gold text-legal-gold" />
                          ))}
                        </div>
                        <Quote className="w-8 h-8 text-legal-gold/25 group-hover:text-legal-gold/40 transition-colors duration-500" />
                      </div>

                      {/* Review text */}
                      <p className="text-white/80 leading-relaxed italic mb-8 group-hover:text-white transition-colors duration-300 text-sm md:text-base">
                        "{item.text}"
                      </p>
                    </div>

                    {/* Client Info Section */}
                    <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-auto">
                      {/* Avatar Initials Badge */}
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.avatarBg} p-[1.5px] shadow-lg shadow-black/30 flex-shrink-0`}>
                        <div className="w-full h-full rounded-full bg-legal-navy flex items-center justify-center">
                          <span className="text-sm font-bold text-white tracking-wider font-serif">
                            {item.initials}
                          </span>
                        </div>
                      </div>

                      {/* Name, Location & Designation */}
                      <div>
                        <h4 className="font-bold text-white text-base group-hover:text-legal-gold transition-colors duration-300">
                          {item.name}
                        </h4>
                        <div className="flex items-center gap-1.5 mt-0.5 text-xs text-white/50">
                          <MapPin className="w-3.5 h-3.5 text-legal-gold/70" />
                          <span>{item.location}, {item.country}</span>
                          <span className="text-sm">{item.flag}</span>
                        </div>
                        <div className="text-[10px] text-legal-gold uppercase tracking-wider font-medium mt-1">
                          {item.caseType}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bullet Pagination indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > currentIndex ? 1 : -1);
                setCurrentIndex(i);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === i 
                  ? "w-8 bg-legal-gold" 
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
