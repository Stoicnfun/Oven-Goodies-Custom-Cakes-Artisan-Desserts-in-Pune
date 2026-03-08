import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Star, Cake } from "lucide-react";
import { useRef } from "react";
import heroImg from "@/assets/og-hero.jpg";

const FloatingElement = ({ className, delay = 0, children }: { className: string; delay?: number; children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.5 + delay, duration: 0.8, type: "spring" }}
    className={className}
  >
    {children}
  </motion.div>
);

const OGHero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
        <img src={heroImg} alt="Oven Goodies artisan cake" className="w-full h-full object-cover" />
      </motion.div>

      {/* Multi-layer overlay */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 grain-overlay" />

      {/* Radial glow behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] gradient-radial-honey pointer-events-none" />

      {/* Floating decorative elements */}
      <FloatingElement className="absolute top-[15%] left-[8%] animate-float-slow" delay={0}>
        <div className="w-20 h-20 rounded-full border border-honey/20 flex items-center justify-center">
          <Cake className="w-8 h-8 text-honey/30" />
        </div>
      </FloatingElement>
      <FloatingElement className="absolute top-[20%] right-[10%] animate-float-reverse" delay={0.3}>
        <div className="w-3 h-3 rounded-full bg-honey/40" />
      </FloatingElement>
      <FloatingElement className="absolute bottom-[25%] left-[15%] animate-float" delay={0.5}>
        <div className="w-2 h-2 rounded-full bg-caramel/30" />
      </FloatingElement>
      <FloatingElement className="absolute bottom-[30%] right-[12%] animate-float-slow" delay={0.2}>
        <div className="w-16 h-16 border border-vanilla/10 rounded-full" />
      </FloatingElement>

      {/* Main content */}
      <motion.div style={{ y: textY, opacity }} className="relative z-10 text-center px-6 max-w-5xl">
        {/* Animated badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="inline-flex items-center gap-3 mb-8 px-6 py-2 rounded-full border border-honey/30 bg-cocoa/30 backdrop-blur-md"
        >
          <div className="w-2 h-2 rounded-full bg-honey animate-pulse-glow" />
          <span className="font-body text-honey text-xs uppercase tracking-[0.4em]">Homebaker • Pune</span>
          <div className="w-2 h-2 rounded-full bg-honey animate-pulse-glow" />
        </motion.div>

        {/* Staggered title */}
        <div className="overflow-hidden mb-2">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-vanilla font-normal leading-[0.9]">
              Oven
            </h1>
          </motion.div>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl italic text-honey font-normal leading-[0.9]">
              Goodies
            </h1>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "6rem" }}
          transition={{ delay: 1, duration: 0.8 }}
          className="h-px bg-honey mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-body text-vanilla/60 text-lg md:text-xl font-light max-w-2xl mx-auto mb-6 leading-relaxed"
        >
          Handcrafted with love from our kitchen to your celebrations.
          Custom cakes, brownies, cheesecakes & more — baked fresh, never mass-produced.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-1.5 mb-12"
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 + i * 0.1, type: "spring" }}
            >
              <Star className="w-5 h-5 fill-honey text-honey" />
            </motion.div>
          ))}
          <span className="text-vanilla/50 font-body text-sm ml-3 font-light">4.9 on Google • 68 reviews</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="#goodies"
            className="group relative gradient-honey text-cocoa font-body font-semibold text-sm uppercase tracking-widest px-12 py-4.5 rounded-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-honey/40"
          >
            <span className="relative z-10">Explore Our Goodies</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </a>
          <a
            href="#order"
            className="border border-vanilla/20 text-vanilla font-body text-sm uppercase tracking-widest px-12 py-4.5 rounded-full hover:bg-vanilla/5 hover:border-vanilla/40 transition-all duration-500 backdrop-blur-sm"
          >
            Place an Order
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-body text-vanilla/30 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-vanilla/30 to-transparent animate-gentle-bob" />
      </motion.div>
    </section>
  );
};

export default OGHero;
