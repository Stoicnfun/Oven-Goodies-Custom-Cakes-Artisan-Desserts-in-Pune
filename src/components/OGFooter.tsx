import { Heart, Instagram, Facebook } from "lucide-react";
import { motion } from "framer-motion";

const OGFooter = () => (
  <footer className="relative bg-cocoa overflow-hidden">
    <div className="absolute inset-0 grain-overlay" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-honey/20 to-transparent" />

    {/* Main footer */}
    <div className="container mx-auto px-6 pt-20 pb-12 relative z-10">
      <div className="grid md:grid-cols-3 gap-12 mb-16">
        {/* Brand */}
        <div>
          <a href="#home" className="inline-block mb-6">
            <span className="font-display text-4xl text-vanilla">Oven </span>
            <span className="font-display text-4xl italic text-honey">Goodies</span>
          </a>
          <p className="font-body text-vanilla/40 text-sm leading-relaxed max-w-xs">
            A homebaker in Pune crafting custom cakes, brownies, cheesecakes &
            sweet treats with quality ingredients and homemade warmth.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-body text-xs uppercase tracking-[0.3em] text-honey mb-6">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {["Home", "Story", "Goodies", "Reviews", "Order"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-body text-vanilla/50 hover:text-honey text-sm transition-colors duration-300 w-fit"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Social & contact */}
        <div>
          <h4 className="font-body text-xs uppercase tracking-[0.3em] text-honey mb-6">Connect</h4>
          <p className="font-body text-vanilla/40 text-sm mb-6">
            Follow us for daily bake updates and behind-the-scenes kitchen moments.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-11 h-11 rounded-full border border-vanilla/15 flex items-center justify-center hover:border-honey/40 hover:bg-honey/10 transition-all duration-300"
              >
                <Icon className="w-4 h-4 text-vanilla/50" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-vanilla/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-vanilla/25 text-xs flex items-center gap-1">
          Baked with <Heart className="w-3 h-3 text-honey" /> in Pune © 2024
        </p>
        <p className="font-body text-vanilla/20 text-xs">
          Designed with love for Oven Goodies
        </p>
      </div>
    </div>
  </footer>
);

export default OGFooter;
