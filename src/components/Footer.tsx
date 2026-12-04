import { Star, MapPin, Phone, Instagram, Facebook, Mail, Globe } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book Now", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy.html" },
  { label: "Copyright", href: "/copyright.html" },
];

const DEVELOPER_EMAIL = "info@arthitservices.com";
const DEVELOPER_WEBSITE = "arthitservices.com";

const Footer = () => {
  const isHomePage = useLocation().pathname === "/";
  const sectionHref = (hash: string) => (isHomePage ? hash : `/${hash}`);

  return (
    <footer className="bg-[#090909] text-slate-100 py-14 border-t border-gold/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 font-display font-bold tracking-wide text-foreground -ml-4 -my-5">
              <img src="/edited_logo_yellow.png" alt="Stella Nail Studio" className="h-auto w-32 rounded-full object-cover" />
              {/* <div>
                <div className="text-lg md:text-2xl">STELLA</div>
                <div className="text-xs md:text-sm uppercase text-gold">NAIL STUDIO</div>
              </div> */}
            </div>
            {/* <h3 className="font-display text-xl font-bold mb-3" style={{ color: "hsl(0 0% 100%)" }}>
              STELLA <span className="text-gold">NAIL STUDIO</span>
            </h3> */}
            <p className="text-sm font-body leading-relaxed mb-4 text-slate-300">
              Luxury Nail Art Studio in Rajkot
            </p>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-xs font-body text-gold">5.0 (110+ Reviews)</span>
            </div>
            <div className="flex gap-3">
              <a href="https://wa.me/918849151381?text=Hello Stella Nail Studio, I want to book a nail service appointment." target="_blank" aria-label="WhatsApp" className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-accent-foreground transition-all">
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/stella_nail.studio/" target="_blank" aria-label="Instagram" className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-accent-foreground transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/stellanailstudio" target="_blank" aria-label="Facebook" className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-accent-foreground transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm mb-4 tracking-wider uppercase text-white">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={sectionHref(link.href)} className="text-sm font-body text-slate-300 hover:text-gold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-sm mb-4 tracking-wider uppercase text-white">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <p className="text-sm font-body" style={{ color: "hsl(20 20% 70%)" }}>
                  Shop 3, Vardhman Heights, New 150 Feet Road, Rajkot 360005
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:08849151381" className="text-sm font-body text-gold hover:underline">+91 88491 51381</a>
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="https://www.instagram.com/stella_nail.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-body text-gold hover:underline"
                >
                  @stella_nail.studio
                </a>
              </div>
              {/* <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href={`mailto:${DEVELOPER_EMAIL}`} className="text-sm font-body text-gold hover:underline break-all">
                  {DEVELOPER_EMAIL}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href={`https://${DEVELOPER_WEBSITE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-body text-gold hover:underline"
                >
                  {DEVELOPER_WEBSITE}
                </a>
              </div> */}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gold/25 pt-6">
          {/* Center: copyright + legal links in the same line */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center">
            <p className="text-xs font-body text-slate-300">
              © {new Date().getFullYear()} Stella Nail Studio. All rights reserved. | Best Nail Salon in Rajkot
            </p>
            <div className="flex items-center gap-3">
              {legalLinks.map((link) => (
                <Link key={link.href} to={link.href} className="text-xs font-body text-slate-300 hover:text-gold transition-colors underline-offset-2 hover:underline">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Very last line: developer credit */}
          <p className="mt-5 text-[11px] sm:text-xs font-body text-slate-400 text-center">
            Website Designed &amp; Developed by{" "}
            <a
              href={`https://${DEVELOPER_WEBSITE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold hover:underline"
            >
              ARTH IT Services
            </a>
          </p>

          {/* Mobile spacer: keeps last content clear of the floating WhatsApp button */}
          <div className="h-14 md:hidden" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
