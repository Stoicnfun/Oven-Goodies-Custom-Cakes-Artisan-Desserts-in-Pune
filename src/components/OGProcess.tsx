import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Wheat, Timer, Flame, Gift } from "lucide-react";

const steps = [
  {
    icon: Wheat,
    title: "Source",
    desc: "Premium butter, Belgian chocolate, farm-fresh eggs — only the best make it into our kitchen.",
    number: "01",
  },
  {
    icon: Timer,
    title: "Craft",
    desc: "Every batter mixed by hand, every decoration placed with intention. No shortcuts, no compromises.",
    number: "02",
  },
  {
    icon: Flame,
    title: "Bake",
    desc: "Perfectly timed, lovingly watched. Each treat baked to golden perfection in small batches.",
    number: "03",
  },
  {
    icon: Gift,
    title: "Deliver",
    desc: "Packaged with care and delivered fresh to your door — ready to create sweet memories.",
    number: "04",
  },
];

const OGProcess = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-cream" />
      <div className="absolute inset-0 grain-overlay" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-20 w-40 h-40 blob-shape bg-honey/5" />
      <div className="absolute bottom-20 left-10 w-56 h-56 blob-shape bg-caramel/5" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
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
            Our Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-foreground font-normal"
          >
            How We <span className="italic text-cinnamon">Bake</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-honey/40 via-caramel/30 to-honey/40 origin-left"
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-center group"
            >
              {/* Number badge */}
              <div className="relative mx-auto mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.2, type: "spring", stiffness: 200 }}
                  className="w-32 h-32 rounded-full bg-background border-2 border-honey/30 flex items-center justify-center mx-auto relative group-hover:border-honey/60 transition-all duration-500 group-hover:shadow-xl group-hover:shadow-honey/15"
                >
                  <step.icon className="w-10 h-10 text-honey group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full gradient-honey flex items-center justify-center shadow-lg">
                    <span className="font-body text-[10px] font-bold text-cocoa">{step.number}</span>
                  </div>
                </motion.div>
              </div>

              <h3 className="font-display text-2xl text-foreground mb-3">{step.title}</h3>
              <p className="font-body text-sm text-muted-foreground font-light leading-relaxed max-w-[220px] mx-auto">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OGProcess;
