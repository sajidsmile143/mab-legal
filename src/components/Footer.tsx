import { Scale, Mail, MapPin, Phone, Globe, MessageSquare, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Scale className="w-8 h-8 text-legal-gold" />
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-white">M. Ajmal Bhatti</span>
                <span className="text-[10px] uppercase text-legal-gold">Advocate High Court</span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              Dedicated to upholding the rule of law and providing uncompromising legal defense for over a decade.
            </p>
            <div className="flex gap-4">
              {[Globe, MessageSquare, Share2].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-legal-gold hover:border-legal-gold transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About", "Practice Areas", "Overseas Clients", "FAQ"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm text-white/50 hover:text-legal-gold transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-6">Practice Areas</h4>
            <ul className="space-y-4">
              {["Civil Law", "Criminal Law", "Family Law", "Revenue Matters", "Corporate Law"].map((item) => (
                <li key={item}>
                  <a href="#practice-areas" className="text-sm text-white/50 hover:text-legal-gold transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-legal-gold flex-shrink-0" />
                <span className="text-sm text-white/50">High Court Chambers, Lahore / Faisalabad, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-legal-gold flex-shrink-0" />
                <a href="https://wa.me/923017683233?text=Assalamualaikum%2C%20I%20want%20to%20discuss%20my%20legal%20matter%20in%20Pakistan.%20Please%20guide%20me%20about%20the%20process." className="text-sm text-white/50 hover:text-legal-gold transition-colors">+92 301 7683233</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-legal-gold flex-shrink-0" />
                <a href="https://wa.me/923332511993?text=Assalamualaikum%2C%20I%20want%20to%20discuss%20my%20legal%20matter%20in%20Pakistan.%20Please%20guide%20me%20about%20the%20process." className="text-sm text-white/50 hover:text-legal-gold transition-colors">+92 333 2511993</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-legal-gold flex-shrink-0" />
                <span className="text-sm text-white/50">info@ajmalbhatti.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-xs text-white/30 text-center" suppressHydrationWarning>
            © {new Date().getFullYear()} Muhammad Ajmal Bhatti. All rights reserved. Professional Legal Consultancy.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
