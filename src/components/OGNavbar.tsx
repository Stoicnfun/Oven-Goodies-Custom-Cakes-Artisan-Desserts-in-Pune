import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "Story", href: "#story" },
  { label: "Goodies", href: "#goodies" },
  { label: "Reviews", href: "#reviews" },
  { label: "Order", href: "#order" },
];

const OGNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-cocoa/95 backdrop-blur-xl py-3 shadow-2xl shadow-cocoa/20"
            : "bg-transparent py-6"
        }`}
      >
        {/* Progress line at top */}
        {scrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-honey/30 to-transparent" />
        )}

        <div className="container mx-auto flex items-center justify-between px-6">
          <a href="#home" className="group flex items-center gap-2">
            <span className="font-display text-2xl md:text-3xl text-vanilla tracking-wide group-hover:text-vanilla/80 transition-colors">
              Oven
            </span>
            <span className="font-display text-2xl md:text-3xl italic text-honey group-hover:text-honey/80 transition-colors">
              Goodies
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-vanilla/60 hover:text-honey font-body text-xs uppercase tracking-[0.25em] transition-all duration-300 relative after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-0.5 after:bg-honey after:transition-all after:duration-300 after:rounded-full hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#order"
              className="group relative gradient-honey text-cocoa font-body font-semibold text-xs uppercase tracking-widest px-7 py-3 rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-honey/30"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5" /> Order Now
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden text-vanilla">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-cocoa/98 backdrop-blur-xl overflow-hidden"
            >
              <div className="flex flex-col items-center gap-7 py-10">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-vanilla/60 hover:text-honey font-body text-sm uppercase tracking-widest transition-colors"
                  >
                    {l.label}
                  </motion.a>
                ))}
                <a
                  href="#order"
                  onClick={() => setOpen(false)}
                  className="gradient-honey text-cocoa font-body font-semibold text-xs uppercase tracking-widest px-8 py-3 rounded-full mt-2"
                >
                  Order Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Floating scroll-to-top */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full gradient-honey flex items-center justify-center shadow-xl shadow-honey/30 hover:shadow-2xl hover:shadow-honey/40 transition-all duration-300"
          >
            <svg className="w-5 h-5 text-cocoa" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default OGNavbar;
