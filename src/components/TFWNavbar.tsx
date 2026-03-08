import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "Story", href: "#story" },
  { label: "La Carte", href: "#menu" },
  { label: "Ambiance", href: "#ambiance" },
  { label: "Avis", href: "#reviews" },
  { label: "Visite", href: "#visit" },
];

const TFWNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      scrolled ? "bg-noir/95 backdrop-blur-lg py-3 shadow-xl" : "bg-transparent py-6"
    }`}>
      <div className="container mx-auto flex items-center justify-between px-6">
        <a href="#home" className="group">
          <span className="font-display text-2xl md:text-3xl font-light text-pearl tracking-wider">
            The French
          </span>
          <span className="font-display text-2xl md:text-3xl italic text-champagne ml-2">
            Window
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-pearl/70 hover:text-champagne font-body text-xs uppercase tracking-[0.25em] transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-champagne after:transition-all after:duration-300 hover:after:w-full">
              {l.label}
            </a>
          ))}
          <a href="tel:9766644202"
            className="flex items-center gap-2 border border-champagne/40 text-champagne font-body text-xs uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-champagne/10 transition-all duration-300">
            <Phone className="w-3.5 h-3.5" /> Réserver
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-pearl">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-noir/95 backdrop-blur-lg overflow-hidden">
            <div className="flex flex-col items-center gap-6 py-8">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="text-pearl/70 hover:text-champagne font-body text-sm uppercase tracking-widest transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default TFWNavbar;
