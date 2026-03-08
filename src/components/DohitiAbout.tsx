import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PawPrint, Heart, Clock } from "lucide-react";
import gardenImg from "@/assets/dohiti-garden.jpg";

const DohitiAbout = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background overflow-hidden" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-primary uppercase tracking-[0.3em] text-xs mb-3">
              Our Story
            </p>
            <div className="sage-line mb-8" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-6">
              A Small Cafe with a{" "}
              <span className="italic text-terracotta">Big Heart</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-5">
              Tucked away inside Kalpana Villa Society in Viman Nagar, Dohiti Bake House 
              is that hidden gem you discover through a friend — and never stop returning to. 
              Founded by baker <strong className="text-foreground">Geeta Pathak</strong>, every item 
              is handcrafted with seasonal ingredients and genuine love.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Step through the wicket gate into a garden patch, and the aroma of freshly baked 
              sourdough hits you. Shelves lined with artisan bread, a display case of croissant 
              wheels in flavors like Black Sesame, Jaggery Caramel, and Blueberry — this is 
              baking elevated to an art form.
            </p>

            <div className="flex flex-wrap gap-6">
              {[
                { icon: PawPrint, label: "Pet Friendly" },
                { icon: Heart, label: "Made with Love" },
                { icon: Clock, label: "9 AM – 10 PM" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-body text-sm font-medium text-foreground">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="img-zoom">
              <img
                src={gardenImg}
                alt="Dohiti garden seating area with lush greenery"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-6 -left-6 gradient-sage text-linen p-5 rounded-2xl shadow-2xl hidden lg:block"
            >
              <p className="font-display text-3xl">4.7★</p>
              <p className="font-body text-xs uppercase tracking-wider mt-1">635+ Reviews</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DohitiAbout;
