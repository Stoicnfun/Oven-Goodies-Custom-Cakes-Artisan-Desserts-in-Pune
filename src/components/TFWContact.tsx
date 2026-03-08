import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Instagram, Wifi, CreditCard } from "lucide-react";

const TFWContact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="visit" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-rose text-xs uppercase tracking-[0.4em] mb-4">Rendez-vous</p>
          <div className="rose-line mb-10" />
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-foreground font-light">
            Venez <span className="italic text-rose font-normal">Nous Voir</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Map */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}
            className="lg:col-span-3 rounded-xl overflow-hidden shadow-xl h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.894!3d18.536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0695e0c0001%3A0x1a2b3c4d5e6f7890!2sThe%20French%20Window%20Patisserie!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="The French Window Patisserie" />
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col justify-center gap-7">
            {[
              { icon: MapPin, title: "Address", text: "Row House, Plot A-4, Lane 5, Dhole Patil Road, Koregaon Park, Pune" },
              { icon: Phone, title: "Réservation", text: "+91 9766644202", href: "tel:9766644202" },
              { icon: Clock, title: "Horaires", text: "Mon–Sun: 9:00 AM – 11:00 PM" },
              { icon: Instagram, title: "Instagram", text: "@thefrenchwindowpatisserie", href: "https://instagram.com/thefrenchwindowpatisserie" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blush flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-rose" />
                  </div>
                  <div>
                    <h3 className="font-display text-base text-foreground mb-0.5">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="font-body text-sm text-muted-foreground hover:text-rose transition-colors font-light">{item.text}</a>
                    ) : (
                      <p className="font-body text-sm text-muted-foreground font-light">{item.text}</p>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Features */}
            <div className="flex flex-wrap gap-3 mt-2">
              {[
                { icon: Wifi, label: "Wi-Fi" },
                { icon: CreditCard, label: "Cards" },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <span key={f.label} className="flex items-center gap-2 bg-blush/50 text-mauve text-xs font-body px-4 py-2 rounded-full">
                    <Icon className="w-3.5 h-3.5" /> {f.label}
                  </span>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TFWContact;
