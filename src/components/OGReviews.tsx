import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Aayu Chaturvedi",
    text: "The cake was very tasty, fresh, soft and perfectly sweet. Everyone loved it! The attention to detail was impeccable.",
    rating: 5,
    highlight: "perfectly sweet",
  },
  {
    name: "Parth Parmar",
    text: "You can really taste the difference with a home baker! Everything felt so fresh & made with high-quality ingredients — no artificial aftertaste. Highly recommended!",
    rating: 5,
    highlight: "taste the difference",
  },
  {
    name: "Priya Shukla",
    text: "The cake was exactly how we wanted the design — beautiful! The cake was scrumptious and very tasty. It had a fluffy and spongy texture. Overall a great cake!",
    rating: 5,
    highlight: "exactly how we wanted",
  },
  {
    name: "Chetna Mistry",
    text: "Absolutely the best baker in Pune! Every detail was perfect, from the flavour to the presentation. Made our birthday celebration more special.",
    rating: 5,
    highlight: "best baker in Pune",
  },
];

const OGReviews = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section id="reviews" className="relative section-padding overflow-hidden" ref={ref}>
      <div className="absolute inset-0 gradient-warm" />
      <div className="absolute inset-0 grain-overlay" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-32 h-32 rounded-full border border-vanilla/5 animate-float-slow" />
      <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full border border-honey/10 animate-float-reverse" />
      <Quote className="absolute top-32 right-32 w-40 h-40 text-vanilla/3 hidden lg:block" />

      <div className="container mx-auto relative z-10">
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
            Love Letters
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-vanilla font-normal"
          >
            What Our <span className="italic text-honey">Foodies</span> Say
          </motion.h2>
        </div>

        {/* Featured review - large */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="relative bg-vanilla/5 backdrop-blur-md border border-vanilla/10 rounded-3xl p-10 md:p-14">
            <Quote className="w-12 h-12 text-honey/20 mb-6" />
            <motion.p
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-2xl md:text-3xl text-vanilla/90 font-normal leading-relaxed italic mb-8"
            >
              "{reviews[active].text}"
            </motion.p>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full gradient-honey flex items-center justify-center shadow-lg">
                  <span className="font-display text-lg text-cocoa font-bold">
                    {reviews[active].name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <p className="font-body text-vanilla font-medium text-lg">{reviews[active].name}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-honey text-honey" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-3">
                <button
                  onClick={() => setActive((prev) => (prev - 1 + reviews.length) % reviews.length)}
                  className="w-12 h-12 rounded-full border border-vanilla/20 flex items-center justify-center hover:border-honey/50 hover:bg-honey/10 transition-all duration-300"
                >
                  <ChevronLeft className="w-5 h-5 text-vanilla/60" />
                </button>
                <button
                  onClick={() => setActive((prev) => (prev + 1) % reviews.length)}
                  className="w-12 h-12 rounded-full border border-vanilla/20 flex items-center justify-center hover:border-honey/50 hover:bg-honey/10 transition-all duration-300"
                >
                  <ChevronRight className="w-5 h-5 text-vanilla/60" />
                </button>
              </div>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center gap-2 mt-8">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active ? "w-8 bg-honey" : "w-1.5 bg-vanilla/20 hover:bg-vanilla/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Small review cards */}
        <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <motion.button
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }}
              onClick={() => setActive(i)}
              className={`p-5 rounded-2xl text-left transition-all duration-500 border ${
                i === active
                  ? "bg-honey/15 border-honey/30"
                  : "bg-vanilla/5 border-vanilla/5 hover:border-vanilla/15"
              }`}
            >
              <p className="font-body text-vanilla/60 text-xs font-light line-clamp-2 mb-3 italic">
                "{review.highlight}"
              </p>
              <p className="font-body text-vanilla/80 text-sm font-medium">{review.name}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OGReviews;
