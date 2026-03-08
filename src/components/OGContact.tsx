import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone, Truck, ShoppingBag, MessageCircle } from "lucide-react";

const OGContact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="order" className="relative section-padding overflow-hidden" ref={ref}>
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 grain-overlay" />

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
            Order & Visit
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-foreground font-normal"
          >
            Get Your <span className="italic text-cinnamon">Goodies</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {[
              {
                icon: MapPin,
                title: "Find Us",
                content: (
                  <>
                    Amorapolis, Sr 12/4, DN Parande Park Marg,<br />
                    Adjacent to Porwal Road, Pune, Maharashtra
                  </>
                ),
              },
              {
                icon: Clock,
                title: "Hours",
                content: (
                  <>
                    Tuesday — Sunday: 9:00 AM – 5:00 PM<br />
                    <span className="text-cinnamon font-medium">Monday: Closed</span>
                  </>
                ),
              },
              {
                icon: Phone,
                title: "Get in Touch",
                content: (
                  <>
                    DM us on social media or call to place your order.<br />
                    Custom cakes require 2–3 days advance notice.
                  </>
                ),
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="flex items-start gap-6 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-honey/10 border border-honey/20 flex items-center justify-center flex-shrink-0 group-hover:bg-honey/20 group-hover:border-honey/40 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-honey/10">
                  <item.icon className="w-6 h-6 text-honey" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-foreground mb-2">{item.title}</h3>
                  <p className="font-body text-muted-foreground font-light leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Feature badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 pt-6"
            >
              {[
                { icon: Truck, label: "Delivery Available" },
                { icon: ShoppingBag, label: "Takeaway" },
                { icon: MessageCircle, label: "DM to Order" },
              ].map((b) => (
                <div
                  key={b.label}
                  className="flex items-center gap-2 bg-honey/8 border border-honey/15 rounded-full px-5 py-3 hover:bg-honey/15 hover:border-honey/30 transition-all duration-300"
                >
                  <b.icon className="w-4 h-4 text-honey" />
                  <span className="font-body text-xs uppercase tracking-widest text-foreground">
                    {b.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative frame */}
            <div className="absolute -top-3 -left-3 w-20 h-20 border-t-2 border-l-2 border-honey/30 rounded-tl-3xl z-20" />
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-b-2 border-r-2 border-honey/30 rounded-br-3xl z-20" />

            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-cocoa/10 border border-border h-[450px] lg:h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.5!2d73.92!3d18.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMzJzAwLjAiTiA3M8KwNTUnMTIuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Oven Goodies location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OGContact;
