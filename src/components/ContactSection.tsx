import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="section-padding bg-card" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-primary uppercase tracking-[0.3em] text-sm mb-4">
            Visit Us
          </p>
          <div className="gold-separator mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-5xl font-bold text-foreground"
          >
            Find Your Way to <span className="italic text-primary">Us</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="rounded-lg overflow-hidden shadow-xl h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0657!2d73.8950!3d18.5362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1000b4e85d7%3A0x7d3aab5898e0a72!2sGerman%20Bakery!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="German Bakery Location"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col justify-center gap-8"
          >
            {[
              {
                icon: MapPin,
                title: "Address",
                text: "292, N Main Rd, Ragvilas Society, Koregaon Park, Pune, Maharashtra 411001",
              },
              {
                icon: Phone,
                title: "Call Us",
                text: "+91 7276070390",
                href: "tel:7276070390",
              },
              {
                icon: Clock,
                title: "Hours",
                text: "Daily: 8:00 AM – 12:00 AM",
              },
              {
                icon: Instagram,
                title: "Follow Us",
                text: "@germanbakerypune",
                href: "https://instagram.com/germanbakerypune",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-espresso" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-muted-foreground hover:text-primary transition-colors"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <p className="font-body text-muted-foreground">{item.text}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
