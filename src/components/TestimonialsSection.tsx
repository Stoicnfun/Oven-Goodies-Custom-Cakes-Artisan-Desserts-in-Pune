import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    text: "The blueberry cheesecake is divine! This place has been my go-to café for over a decade. The vibe is unmatched in Pune.",
    author: "Priya M.",
    role: "Regular since 2012",
    stars: 5,
  },
  {
    text: "A must-visit in Koregaon Park. The Sachertorte reminds me of Vienna. The outdoor seating with fairy lights is magical.",
    author: "Marcus W.",
    role: "Travel Blogger",
    stars: 5,
  },
  {
    text: "Best breakfast spot in Pune. The croissants are perfectly flaky and the ginger lemon tea is soul-warming. A true gem!",
    author: "Rahul S.",
    role: "Food Enthusiast",
    stars: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-primary uppercase tracking-[0.3em] text-sm mb-4">
            What People Say
          </p>
          <div className="gold-separator mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-5xl font-bold text-foreground"
          >
            Loved by <span className="italic text-primary">Thousands</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card p-8 hover-lift relative"
            >
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-body text-muted-foreground leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-display font-semibold text-foreground">{t.author}</p>
                <p className="font-body text-xs uppercase tracking-wider text-primary">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
