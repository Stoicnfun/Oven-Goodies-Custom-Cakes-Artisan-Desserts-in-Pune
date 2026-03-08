import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import macarons from "@/assets/tfw-macarons.jpg";
import cupcake from "@/assets/tfw-cupcake.jpg";
import eggsBenedict from "@/assets/tfw-eggs-benedict.jpg";
import tiramisu from "@/assets/tfw-tiramisu.jpg";
import hotchocolate from "@/assets/tfw-hotchocolate.jpg";
import opera from "@/assets/tfw-opera.jpg";

const categories = ["All", "Pâtisserie", "Plats", "Boissons"];

const items = [
  { name: "Macarons Parisiens", cat: "Pâtisserie", image: macarons, desc: "Handcrafted daily in every color of the rainbow", price: "₹120" },
  { name: "Red Velvet Cupcake", cat: "Pâtisserie", image: cupcake, desc: "Cloud-like cream cheese frosting on moist velvet sponge", price: "₹180" },
  { name: "Eggs Benedict", cat: "Plats", image: eggsBenedict, desc: "Perfectly poached on brioche with silky hollandaise", price: "₹350" },
  { name: "Tiramisu with Liqueur", cat: "Pâtisserie", image: tiramisu, desc: "Layered mascarpone with an actual kick of booze", price: "₹280" },
  { name: "Belgian Dark Hot Chocolate", cat: "Boissons", image: hotchocolate, desc: "Rich, velvety — customize with mint or cinnamon", price: "₹220" },
  { name: "Opera Cake", cat: "Pâtisserie", image: opera, desc: "Six layers of coffee sponge, ganache, and buttercream", price: "₹320" },
];

const TFWMenu = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? items : items.filter((i) => i.cat === filter);

  return (
    <section id="menu" className="section-padding bg-pearl" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            className="font-body text-rose text-xs uppercase tracking-[0.4em] mb-4">
            La Carte
          </motion.p>
          <div className="rose-line mb-10" />
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-foreground font-light">
            Nos <span className="italic text-rose font-normal">Créations</span>
          </motion.h2>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 mb-14 flex-wrap">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`font-body text-xs uppercase tracking-[0.2em] px-6 py-2.5 rounded-full border transition-all duration-300 ${
                filter === cat
                  ? "bg-rose text-pearl border-rose"
                  : "border-border text-muted-foreground hover:border-rose hover:text-rose"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((item, i) => (
            <motion.div key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group parisian-card hover-elegance overflow-hidden">
              <div className="img-frame h-64 relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-noir/80 backdrop-blur-sm text-champagne font-display text-lg px-4 py-1 rounded-full">
                  {item.price}
                </div>
              </div>
              <div className="p-7">
                <span className="font-body text-[10px] uppercase tracking-[0.3em] text-rose">{item.cat}</span>
                <h3 className="font-display text-2xl text-foreground font-light mt-2 mb-2">{item.name}</h3>
                <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TFWMenu;
