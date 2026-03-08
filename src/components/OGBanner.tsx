import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/og-hero.jpg";

const OGBanner = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative h-[50vh] md:h-[60vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 scale-125">
        <img src={heroImg} alt="Our creations" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-cocoa/70 backdrop-blur-[2px]" />
      <div className="absolute inset-0 grain-overlay" />

      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <p className="font-body text-honey/80 text-xs uppercase tracking-[0.5em] mb-6">
            Every bite tells a story
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-vanilla font-normal leading-tight max-w-4xl">
            Where <span className="italic text-honey">Homemade</span>
            <br />
            Meets Extraordinary
          </h2>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: "6rem" } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-px bg-honey mx-auto mt-8"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default OGBanner;
