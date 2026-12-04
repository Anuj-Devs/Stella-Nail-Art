import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const LegalPage = ({
  eyebrow,
  title,
  titleAccent,
  updated,
  intro,
  sections,
}: LegalPageProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="relative pt-16 md:pt-20 bg-nude-light min-h-screen">
        {/* Header */}
        <section className="relative overflow-hidden py-16 md:py-24 gradient-luxury border-b border-gold/20">
          <div className="container mx-auto px-4 relative z-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-body text-gold hover:text-gold-light transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-body font-semibold tracking-[0.2em] uppercase text-gold mb-3"
            >
              {eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-5xl font-display font-bold leading-tight text-white"
            >
              {title}{" "}
              {titleAccent && (
                <span className="text-gold italic">{titleAccent}</span>
              )}
            </motion.h1>
            <p className="mt-4 text-xs md:text-sm font-body tracking-wider uppercase text-gold-light">
              Last Updated: {updated}
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-card/80 border border-gold/25 rounded-2xl p-6 md:p-12 backdrop-blur-sm shadow-xl">
              <p className="text-sm md:text-base font-body leading-relaxed text-slate-200 mb-10">
                {intro}
              </p>

              <div className="space-y-8">
                {sections.map((section, index) => (
                  <div key={section.heading}>
                    <h2 className="text-lg md:text-xl font-display font-bold text-gold mb-3">
                      {index + 1}. {section.heading}
                    </h2>
                    <div className="space-y-3">
                      {section.body.map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-sm font-body leading-relaxed text-slate-300"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact at the bottom of the page */}
              <div className="mt-12 pt-8 border-t border-gold/25">
                <h2 className="text-lg md:text-xl font-display font-bold text-gold mb-3">
                  Contact
                </h2>
                <p className="text-sm font-body leading-relaxed text-slate-300 mb-4">
                  If you have any questions about this page, please reach out to
                  us:
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="mailto:info@arthitservices.com"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/40 rounded-full text-sm font-body text-gold hover:bg-gold hover:text-accent-foreground transition-all"
                  >
                    <Mail className="w-4 h-4" /> info@arthitservices.com
                  </a>
                  <a
                    href="https://arthitservices.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/40 rounded-full text-sm font-body text-gold hover:bg-gold hover:text-accent-foreground transition-all"
                  >
                    arthitservices.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default LegalPage;
