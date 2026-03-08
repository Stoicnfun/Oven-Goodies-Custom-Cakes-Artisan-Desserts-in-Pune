import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Truck, UtensilsCrossed, Award, ShoppingBag } from "lucide-react";

const services = [
  { icon: UtensilsCrossed, title: "Fine Dining", desc: "Relaxed European-style café dining with rustic charm and artistic décor." },
  { icon: Truck, title: "Door Delivery", desc: "Your favorite pastries and meals delivered fresh to your doorstep." },
  { icon: Award, title: "Quality Food", desc: "Made with the finest ingredients, honoring authentic European recipes." },
  { icon: ShoppingBag, title: "Takeaway", desc: "Grab your favorites on the go — freshly packed with love." },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding gradient-warm relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <p className="font-body text-gold uppercase tracking-[0.3em] text-sm mb-4">
            Our Services
          </p>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-5xl font-bold text-cream"
          >
            An Exquisite <span className="italic text-gold">Experience</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-gold/30 flex items-center justify-center group-hover:bg-gold/10 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-cream mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-cream/60 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
