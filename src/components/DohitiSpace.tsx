import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import gardenImg from "@/assets/dohiti-garden.jpg";
import heroImg from "@/assets/dohiti-hero.jpg";

const DohitiSpace = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="space" ref={ref}>
      {/* Parallax banner */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src={gardenImg} alt="Dohiti garden cafe" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 overlay-botanical" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9 }}
          className="relative z-10 text-center px-6 max-w-2xl"
        >
          <p className="font-body text-wheat uppercase tracking-[0.3em] text-xs mb-4">
            The Space
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-linen leading-tight mb-6">
            A Garden <span className="italic">Hidden</span> in the City
          </h2>
          <p className="font-body text-wheat/70 text-lg leading-relaxed">
            Step through the wicket gate into a green oasis. Outdoor seating surrounded 
            by plants, a cozy indoor bakery filled with the aroma of fresh bread — 
            Dohiti is where Pune's soul takes a peaceful pause.
          </p>
        </motion.div>
      </div>

      {/* Features strip */}
      <div className="bg-background py-16 px-6">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { emoji: "🌿", label: "Garden Seating" },
            { emoji: "🐾", label: "Pet Friendly" },
            { emoji: "🍞", label: "Fresh Daily" },
            { emoji: "☕", label: "Crafted Coffee" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <p className="text-4xl mb-3">{item.emoji}</p>
              <p className="font-display text-sm text-foreground uppercase tracking-wider">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DohitiSpace;
