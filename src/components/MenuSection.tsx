import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import cheesecake from "@/assets/cheesecake.jpg";
import croissants from "@/assets/croissants.jpg";
import sachertorte from "@/assets/sachertorte.jpg";
import fishChips from "@/assets/fish-chips.jpg";
import gingerTea from "@/assets/ginger-tea.jpg";
import bbqBurger from "@/assets/bbq-burger.jpg";

const menuItems = [
  { name: "Blueberry Cheesecake", category: "Signature Dessert", image: cheesecake, price: "₹350" },
  { name: "Fresh Croissants", category: "Bakery Classic", image: croissants, price: "₹180" },
  { name: "Sachertorte", category: "Austrian Legacy", image: sachertorte, price: "₹320" },
  { name: "Fish & Chips", category: "Continental", image: fishChips, price: "₹420" },
  { name: "Ginger Lemon Tea", category: "Beverage", image: gingerTea, price: "₹120" },
  { name: "BBQ Chicken Burger", category: "House Favorite", image: bbqBurger, price: "₹380" },
];

const MenuSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="menu" className="section-padding bg-card">
      <div className="container mx-auto" ref={ref}>
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-body text-primary uppercase tracking-[0.3em] text-sm mb-4"
          >
            Curated Favorites
          </motion.p>
          <div className="gold-separator mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-5xl font-bold text-foreground"
          >
            Our <span className="italic text-primary">Signature</span> Menu
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group glass-card hover-lift overflow-hidden"
            >
              <div className="img-reveal h-56">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-primary mb-2">
                  {item.category}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <span className="font-display text-lg font-bold text-primary">
                    {item.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="tel:7276070390"
            className="inline-block gradient-gold text-espresso font-body font-bold uppercase tracking-wider text-sm px-10 py-4 rounded-full hover:shadow-2xl transition-shadow"
          >
            View Full Menu & Order
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
