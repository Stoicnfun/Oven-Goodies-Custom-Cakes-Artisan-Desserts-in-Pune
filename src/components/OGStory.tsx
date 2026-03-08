import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Heart, Sparkles, Cookie, Award } from "lucide-react";
import kitchenImg from "@/assets/og-kitchen.jpg";

const stats = [
  { number: "4.9", label: "Google Rating", suffix: "★" },
  { number: "68", label: "Happy Reviews", suffix: "+" },
  { number: "100", label: "No Preservatives", suffix: "%" },
];

const OGStory = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section id="story" className="relative section-padding overflow-hidden" ref={ref}>
      {/* Mesh gradient background */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 grain-overlay" />

      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full border border-honey/10" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full border border-caramel/10" />

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image with parallax */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="img-frame overflow-hidden rounded-3xl shadow-2xl shadow-cocoa/20">
              <motion.img
                style={{ scale: imgScale }}
                src={kitchenImg}
                alt="Our warm home kitchen"
                className="w-full h-[550px] object-cover"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
              className="absolute -bottom-8 -right-8 animate-pulse-glow rounded-2xl"
            >
              <div className="gradient-honey text-cocoa rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <p className="font-display text-3xl font-bold">4.9</p>
                </div>
                <p className="font-body text-xs uppercase tracking-widest mt-1">Google Rating</p>
              </div>
            </motion.div>

            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-honey/30 rounded-tl-3xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-honey/30 rounded-br-3xl" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: "4rem" } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="h-0.5 bg-honey mb-6"
            />
            <p className="font-body text-honey text-xs uppercase tracking-[0.4em] mb-6">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground font-normal leading-[1.1] mb-10">
              Baked with <span className="italic text-cinnamon">Love</span>,
              <br />
              Delivered with <span className="italic text-cinnamon">Joy</span>
            </h2>
            <p className="font-body text-muted-foreground font-light leading-relaxed mb-6 text-lg">
              Oven Goodies isn't just a bakery — it's a passion project born from
              a home kitchen in Pune. Every cake, every brownie, every cookie is
              handcrafted with quality ingredients, no preservatives, and a whole
              lot of love.
            </p>
            <p className="font-body text-muted-foreground font-light leading-relaxed mb-12">
              From custom birthday cakes to indulgent cheesecakes, we make each
              order special. Based near Porwal Road, we deliver across Pune —
              bringing the warmth of homemade goodness right to your door.
            </p>

            {/* Feature icons */}
            <div className="grid grid-cols-3 gap-8">
              {[
                { icon: Heart, label: "Made with Love", desc: "Every single batch" },
                { icon: Sparkles, label: "Quality First", desc: "Premium ingredients" },
                { icon: Cookie, label: "Fresh Daily", desc: "Never mass-produced" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.15 }}
                  className="text-center group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-honey/10 border border-honey/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-honey/20 group-hover:border-honey/40 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-honey/10">
                    <item.icon className="w-6 h-6 text-honey" />
                  </div>
                  <p className="font-body text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="font-body text-xs text-muted-foreground mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-24 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center relative">
              {i > 0 && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border" />
              )}
              <p className="font-display text-4xl md:text-5xl text-foreground font-bold">
                {stat.number}
                <span className="text-honey text-2xl">{stat.suffix}</span>
              </p>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OGStory;
