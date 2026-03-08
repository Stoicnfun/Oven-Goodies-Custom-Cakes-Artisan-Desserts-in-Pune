import { motion } from "framer-motion";
import { ChevronDown, Leaf } from "lucide-react";
import heroImg from "@/assets/dohiti-hero.jpg";

const DohitiHero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Dohiti Bake House interior with fresh breads and croissants" className="w-full h-full object-cover" />
        <div className="absolute inset-0 overlay-botanical" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <Leaf className="w-5 h-5 text-sage-light" />
          <span className="font-body text-sage-light text-xs uppercase tracking-[0.4em]">
            Handcrafted · Seasonal · Soulful
          </span>
          <Leaf className="w-5 h-5 text-sage-light" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-6xl md:text-8xl text-linen leading-[0.95]"
        >
          Dohiti
          <br />
          <span className="italic text-terracotta">Bake House</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-body text-wheat/80 text-lg md:text-xl max-w-xl mx-auto mt-8 leading-relaxed"
        >
          A hidden garden bakery in Viman Nagar, Pune. 
          Where every croissant is flaky, every loaf is golden, 
          and every visit feels like coming home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#bakes"
            className="gradient-warm-earth text-linen font-body font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-full hover:shadow-2xl transition-all duration-300"
          >
            Our Fresh Bakes
          </a>
          <a
            href="#about"
            className="border border-wheat/30 text-wheat font-body uppercase tracking-wider text-sm px-8 py-4 rounded-full hover:bg-wheat/10 transition-all duration-300"
          >
            Our Story
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-wheat/50"
      >
        <ChevronDown className="w-7 h-7" />
      </motion.a>
    </section>
  );
};

export default DohitiHero;
