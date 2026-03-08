import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "The croissant wheels are absolutely divine! Black sesame flavor is unlike anything I've ever tasted. This hidden gem is my favorite weekend spot.",
    author: "Aditi R.",
    role: "Foodie, Pune",
    stars: 5,
  },
  {
    text: "Geeta's sourdough is the best in Pune — lasts a whole week and is perfect for breakfast. The garden seating with my dog is pure bliss!",
    author: "Rohit K.",
    role: "Regular Customer",
    stars: 5,
  },
  {
    text: "Stumbled upon Dohiti through Instagram and it's become my go-to. The chocolate berry cake is sinfully good. Cozy vibes, great staff.",
    author: "Meera S.",
    role: "Food Blogger",
    stars: 5,
  },
];

const DohitiReviews = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding gradient-forest" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-wheat uppercase tracking-[0.3em] text-xs mb-3">
            Kind Words
          </p>
          <div className="w-12 h-0.5 bg-terracotta mx-auto mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-5xl text-linen"
          >
            What Our <span className="italic text-terracotta">Guests</span> Say
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.author}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-linen/10 backdrop-blur-sm border border-wheat/10 rounded-2xl p-8 hover-grow relative"
            >
              <Quote className="w-8 h-8 text-wheat/15 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-terracotta text-terracotta" />
                ))}
              </div>
              <p className="font-body text-wheat/80 leading-relaxed mb-6 italic text-sm">
                "{r.text}"
              </p>
              <div>
                <p className="font-display text-linen">{r.author}</p>
                <p className="font-body text-xs uppercase tracking-wider text-terracotta">
                  {r.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DohitiReviews;
