import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import heroBg from "@/assets/hero-bakery.jpg";
import ambienceImg from "@/assets/ambience.jpg";

const AmbienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ambience" className="relative overflow-hidden" ref={ref}>
      {/* Parallax-like background */}
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src={ambienceImg}
          alt="German Bakery ambience"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 overlay-dark" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6 max-w-3xl"
        >
          <p className="font-body text-gold uppercase tracking-[0.3em] text-sm mb-4">
            The Atmosphere
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-cream leading-tight mb-6">
            Where <span className="italic">Stories</span> are Born
          </h2>
          <p className="font-body text-cream/70 text-lg leading-relaxed">
            Quirky décor featuring icons like Jim Morrison and Buddha, fairy-lit outdoor
            seating, and the iconic owl mascot — German Bakery isn't just a café,
            it's a Pune institution.
          </p>
        </motion.div>
      </div>

      {/* Strengths strip */}
      <div className="bg-background py-16 px-6">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { emoji: "🧑‍🍳", label: "Skilled Chefs" },
            { emoji: "✨", label: "Fresh Environment" },
            { emoji: "🛡️", label: "Hygienic Food" },
            { emoji: "🏆", label: "Award Winning" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <p className="text-4xl mb-3">{item.emoji}</p>
              <p className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmbienceSection;
