import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "The first time I tried their caramel cappuccino, I knew I had found my place of comfort. The cupcakes are divine — chocolate is my absolute weakness here.",
    author: "The Famished Reader",
    role: "Food Blogger",
    stars: 5,
  },
  {
    text: "Christadam is a masterpiece — passion-fruit center surrounded by hazelnut and chocolate. Every visit is a new discovery. Babita knows her flavors to perfection.",
    author: "Meera K.",
    role: "Tripadvisor Reviewer",
    stars: 5,
  },
  {
    text: "The Opera cake had six layers of pure bliss. Dog-friendly, gorgeous ambience, and Robin's recommendations never disappoint. Our forever café.",
    author: "Aditya & Priya",
    role: "Regular Patrons",
    stars: 5,
  },
  {
    text: "Goat Cheese and Fig salad blew me away. The crunchiness of almonds with tangy cheese is perfection. Belgian hot chocolate with mint is liquid heaven.",
    author: "Sneha R.",
    role: "Zomato Foodie",
    stars: 5,
  },
];

const TFWReviews = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="reviews" className="section-padding bg-blush/30" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-rose text-xs uppercase tracking-[0.4em] mb-4">Témoignages</p>
          <div className="rose-line mb-10" />
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-foreground font-light">
            Mots <span className="italic text-rose font-normal">d'Amour</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((r, i) => (
            <motion.div key={r.author} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="parisian-card p-8 md:p-10 hover-elegance relative">
              <Quote className="w-10 h-10 text-blush absolute top-8 right-8" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-champagne text-champagne" />
                ))}
              </div>
              <p className="font-display text-lg text-foreground/80 leading-relaxed mb-6 italic font-light">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-rose flex items-center justify-center text-pearl font-display text-sm">
                  {r.author[0]}
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-foreground">{r.author}</p>
                  <p className="font-body text-xs text-rose tracking-wider">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TFWReviews;
