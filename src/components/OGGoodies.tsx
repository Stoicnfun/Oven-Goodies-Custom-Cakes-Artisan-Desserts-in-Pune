import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import birthdayCake from "@/assets/og-birthday-cake.jpg";
import brownies from "@/assets/og-brownies.jpg";
import cheesecake from "@/assets/og-cheesecake.jpg";
import cookies from "@/assets/og-cookies.jpg";
import cupcakes from "@/assets/og-cupcakes.jpg";
import truffle from "@/assets/og-truffle.jpg";

const categories = ["All", "Cakes", "Brownies & Bars", "Desserts"];

const items = [
  { name: "Custom Birthday Cake", cat: "Cakes", image: birthdayCake, desc: "Personalized designs with buttercream or fondant — made for your special day", price: "₹1,400+", tag: "Popular" },
  { name: "Fudgy Brownies", cat: "Brownies & Bars", image: brownies, desc: "Rich, dense, and loaded with chocolate chips — our bestseller", price: "₹500", tag: "Bestseller" },
  { name: "Berry Cheesecake", cat: "Desserts", image: cheesecake, desc: "Creamy New York style with a homemade berry compote topping", price: "₹800", tag: "" },
  { name: "Chocolate Chip Cookies", cat: "Brownies & Bars", image: cookies, desc: "Crispy edges, gooey center — baked fresh for every order", price: "₹350", tag: "" },
  { name: "Pastel Cupcakes", cat: "Cakes", image: cupcakes, desc: "Fluffy vanilla sponge with swirled buttercream in pastel hues", price: "₹120", tag: "New" },
  { name: "Chocolate Truffle Cake", cat: "Cakes", image: truffle, desc: "Layers of dark chocolate mousse with rich ganache drip", price: "₹1,200", tag: "" },
];

const OGGoodies = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? items : items.filter((i) => i.cat === filter);

  return (
    <section id="goodies" className="relative section-padding overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-vanilla" />
      <div className="absolute inset-0 grain-overlay" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-honey/20 to-transparent" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: "4rem" } : {}}
            transition={{ duration: 0.6 }}
            className="h-0.5 bg-honey mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-body text-honey text-xs uppercase tracking-[0.4em] mb-6"
          >
            Our Goodies
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-foreground font-normal"
          >
            Handcrafted <span className="italic text-cinnamon">Delights</span>
          </motion.h2>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-3 mb-16 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative font-body text-xs uppercase tracking-[0.2em] px-7 py-3 rounded-full border transition-all duration-500 overflow-hidden ${
                filter === cat
                  ? "gradient-honey text-cocoa border-transparent font-semibold shadow-lg shadow-honey/20"
                  : "border-border text-muted-foreground hover:border-honey/50 hover:text-honey bg-background"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bake-card hover-rise overflow-hidden glow-card"
              >
                {/* Image with overlay on hover */}
                <div className="relative h-72 overflow-hidden rounded-t-2xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-cocoa/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <motion.a
                      href="#order"
                      whileHover={{ scale: 1.05 }}
                      className="gradient-honey text-cocoa font-body font-semibold text-xs uppercase tracking-widest px-8 py-3 rounded-full shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex items-center gap-2"
                    >
                      Order Now <ArrowRight className="w-4 h-4" />
                    </motion.a>
                  </div>
                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-cocoa/80 backdrop-blur-md text-honey font-display text-lg px-5 py-1.5 rounded-full border border-honey/20">
                    {item.price}
                  </div>
                  {/* Tag badge */}
                  {item.tag && (
                    <div className="absolute top-4 left-4 gradient-honey text-cocoa font-body text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                      {item.tag}
                    </div>
                  )}
                </div>

                <div className="p-8">
                  <span className="font-body text-[10px] uppercase tracking-[0.3em] text-honey font-semibold">
                    {item.cat}
                  </span>
                  <h3 className="font-display text-2xl text-foreground font-normal mt-2 mb-3">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default OGGoodies;
