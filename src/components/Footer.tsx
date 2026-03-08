import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-warm py-12 px-6">
      <div className="container mx-auto text-center">
        <a href="#home" className="font-display text-3xl font-bold text-cream tracking-wide">
          German <span className="text-gold">Bakery</span>
        </a>
        <p className="font-body text-cream/50 text-sm mt-4 max-w-md mx-auto">
          Pune's beloved café since 1988. Where every bite tells a story
          and every visit feels like home.
        </p>
        <div className="w-16 h-px bg-gold/30 mx-auto my-6" />
        <p className="font-body text-cream/40 text-xs flex items-center justify-center gap-1">
          Made with <Heart className="w-3 h-3 fill-gold text-gold" /> in Koregaon Park
        </p>
      </div>
    </footer>
  );
};

export default Footer;
