import { Scale, Mail, MapPin, Phone } from "lucide-react";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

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
                <span className="text-xl font-serif font-bold text-white uppercase">MUHAMMAD AJMAL BHATTI</span>
                <span className="text-[9px] uppercase text-legal-gold font-sans font-semibold tracking-wider">Advocate High Court & Judicial Instructor</span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              Dedicated to upholding the rule of law and providing uncompromising legal defense for over a decade.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/share/1H3jQuFhPF/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-legal-gold hover:border-legal-gold transition-all hover:scale-110"
                aria-label="Facebook Page"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a 
                href="https://www.youtube.com/@motivationallawyer" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-legal-gold hover:border-legal-gold transition-all hover:scale-110"
                aria-label="YouTube Channel"
              >
                <YoutubeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About", "Practice Areas", "Overseas Clients", "Testimonials", "FAQ"].map((item) => (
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
                <span className="text-sm text-white/50">Office no. 06, Third Floor, Sadiq Plaza, The Mall, Lahore, Pakistan</span>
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
                <a href="mailto:Ajmallawyer@yahoo.com" className="text-sm text-white/50 hover:text-legal-gold transition-colors">Ajmallawyer@yahoo.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-xs text-white/30 text-center" suppressHydrationWarning>
            © {new Date().getFullYear()} MUHAMMAD AJMAL BHATTI. All rights reserved. Professional Legal Consultancy.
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
