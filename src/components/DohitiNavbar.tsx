import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Bakes", href: "#bakes" },
  { label: "Space", href: "#space" },
  { label: "Visit", href: "#visit" },
];

const DohitiNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bark/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <a href="#home" className="font-display text-2xl text-linen tracking-wide">
          dohiti<span className="text-terracotta">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-linen/70 hover:text-terracotta font-body text-sm tracking-widest uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:8830454474"
            className="flex items-center gap-2 gradient-warm-earth text-linen font-body font-semibold text-sm px-5 py-2.5 rounded-full hover:shadow-lg transition-shadow"
          >
            <Phone className="w-4 h-4" />
            Call Us
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-linen">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bark/95 backdrop-blur-md overflow-hidden"
          >
            <div className="flex flex-col items-center gap-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-linen/70 hover:text-terracotta font-body text-sm uppercase tracking-widest transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default DohitiNavbar;
