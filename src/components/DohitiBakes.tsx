import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import croissantWheel from "@/assets/dohiti-croissant-wheel.jpg";
import sourdough from "@/assets/dohiti-sourdough.jpg";
import chocolateCake from "@/assets/dohiti-chocolate-cake.jpg";
import banhmi from "@/assets/dohiti-banhmi.jpg";
import teacake from "@/assets/dohiti-teacake.jpg";
import coffee from "@/assets/dohiti-coffee.jpg";

const bakes = [
  { name: "Wheel Croissant", tag: "Signature", image: croissantWheel, desc: "Black Sesame, Jaggery Caramel, Blueberry & more" },
  { name: "Artisan Sourdough", tag: "Daily Fresh", image: sourdough, desc: "Slow-fermented, crusty golden loaf" },
  { name: "Chocolate Berry Cake", tag: "Indulgence", image: chocolateCake, desc: "Layers of moist chocolate with fresh berries" },
  { name: "Grilled Chicken Sandwich", tag: "Savory", image: banhmi, desc: "Asian-inspired on a freshly baked croissant" },
  { name: "Seasonal Tea Cake", tag: "Baker's Pick", image: teacake, desc: "Glazed with seasonal fruits and herbs" },
  { name: "Crafted Latte", tag: "Beverage", image: coffee, desc: "Aromatic house-blend with latte art" },
];

const DohitiBakes = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="bakes" className="section-padding bg-linen" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-body text-primary uppercase tracking-[0.3em] text-xs mb-3"
          >
            Fresh from the Oven
          </motion.p>
          <div className="sage-line mx-auto mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-5xl text-foreground"
          >
            Our <span className="italic text-terracotta">Handcrafted</span> Bakes
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bakes.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group botanical-card hover-grow overflow-hidden"
            >
              <div className="img-zoom h-60">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <span className="inline-block font-body text-[10px] uppercase tracking-[0.2em] text-primary bg-sage-light px-3 py-1 rounded-full mb-3">
                  {item.tag}
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">{item.name}</h3>
                <p className="font-body text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 font-body text-muted-foreground text-sm"
        >
          Order via <strong className="text-foreground">Swiggy</strong>, <strong className="text-foreground">Zomato</strong>, or walk in for the freshest picks!
        </motion.p>
      </div>
    </section>
  );
};

export default DohitiBakes;
