import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroImg from "@/assets/tfw-hero.jpg";

const TFWHero = () => (
  <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImg} alt="The French Window Patisserie with macarons and chandeliers" className="w-full h-full object-cover" />
      <div className="absolute inset-0 overlay-french" />
    </div>

    <div className="relative z-10 text-center px-6 max-w-4xl">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
        className="font-body text-champagne/80 text-xs uppercase tracking-[0.5em] mb-8">
        Pâtisserie Française · Koregaon Park · Pune
      </motion.p>

      <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}
        className="font-display text-6xl md:text-8xl lg:text-9xl text-pearl font-light leading-[0.9] tracking-wide">
        The French
        <br />
        <span className="italic font-normal text-champagne">Window</span>
      </motion.h1>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}
        className="font-display italic text-pearl/60 text-xl md:text-2xl mt-6 tracking-wide">
        Patisserie
      </motion.p>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 1 }}
        className="w-20 h-px bg-champagne mx-auto my-10" />

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
        className="font-body text-pearl/70 text-base md:text-lg max-w-xl mx-auto leading-relaxed font-light">
        A haven for desserts and good food, tucked away in the quiet lanes of Koregaon Park. 
        Where French elegance meets Pune's warmth.
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.5 }}
        className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
        <a href="#menu"
          className="gradient-champagne text-noir font-body font-medium uppercase tracking-[0.2em] text-xs px-10 py-4 rounded-full hover:shadow-2xl hover:shadow-champagne/20 transition-all duration-500">
          Explore La Carte
        </a>
        <a href="#story"
          className="border border-pearl/25 text-pearl font-body uppercase tracking-[0.2em] text-xs px-10 py-4 rounded-full hover:bg-pearl/5 transition-all duration-500">
          Notre Histoire
        </a>
      </motion.div>
    </div>

    <motion.a href="#marquee" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-pearl/40">
      <ChevronDown className="w-6 h-6" />
    </motion.a>
  </section>
);

export default TFWHero;
