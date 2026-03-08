import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ambienceImg from "@/assets/ambience.jpg";

const StorySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="img-reveal">
              <img
                src={ambienceImg}
                alt="German Bakery cozy outdoor seating with string lights"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-6 -right-6 gradient-warm text-cream p-6 rounded-lg shadow-2xl hidden lg:block"
            >
              <p className="font-display text-4xl font-bold">35+</p>
              <p className="font-body text-sm uppercase tracking-wider">Years of Legacy</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <p className="font-body text-primary uppercase tracking-[0.3em] text-sm mb-4">
              Our Story
            </p>
            <div className="gold-separator !mx-0 mb-8" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              A Rich Legacy Since the{" "}
              <span className="italic text-primary">Late 1980s</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Opened in 1988 in Koregaon Park — a posh, green neighborhood — German Bakery
              was founded in collaboration with a German traveler, <strong>Woody Klaus</strong>,
              who first started a bakery in Goa to cater to European tastes.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              For decades, it has served as a lively meeting spot among college students,
              expatriates retreating at the nearby Osho International Meditation Resort,
              and families — all drawn by its friendly, inclusive atmosphere and soul-filled
              café experiences.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {[
                { num: "1988", label: "Established" },
                { num: "4.0★", label: "Zomato Rating" },
                { num: "5000+", label: "Reviews" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl md:text-3xl font-bold text-primary">
                    {stat.num}
                  </p>
                  <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
