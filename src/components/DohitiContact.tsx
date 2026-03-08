import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const DohitiContact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="visit" className="section-padding bg-linen" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-primary uppercase tracking-[0.3em] text-xs mb-3">
            Visit Us
          </p>
          <div className="sage-line mx-auto mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-5xl text-foreground"
          >
            Find <span className="italic text-terracotta">Dohiti</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden shadow-xl h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.5!2d73.9200!3d18.5680!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1fbe4b892f7%3A0x2a42caf7773f2cc0!2sDohiti%20Bake%20House!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dohiti Bake House Location"
            />
          </motion.div>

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
                text: "Villa 4, Kalpana Villa Society, Anand Vidya Niketan High School Rd, Viman Nagar, Pune 411014",
              },
              {
                icon: Phone,
                title: "Call Us",
                text: "+91 8830454474",
                href: "tel:8830454474",
              },
              {
                icon: Clock,
                title: "Hours",
                text: "Tue–Sun: 9:00 AM – 10:00 PM (Closed Monday)",
              },
              {
                icon: Instagram,
                title: "Instagram",
                text: "@dohiti_",
                href: "https://instagram.com/dohiti_",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl gradient-sage flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-linen" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="font-body text-muted-foreground hover:text-primary transition-colors text-sm">
                        {item.text}
                      </a>
                    ) : (
                      <p className="font-body text-muted-foreground text-sm">{item.text}</p>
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

export default DohitiContact;
