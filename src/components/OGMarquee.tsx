import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const OGMarquee = () => {
  const items = ["Custom Cakes", "✦", "Fudgy Brownies", "✦", "Cheesecakes", "✦", "Cupcakes", "✦", "Cookies", "✦", "Chocolate Truffles", "✦", "Birthday Specials", "✦", "Celebration Cakes", "✦"];
  const doubled = [...items, ...items];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="relative bg-cocoa py-6 overflow-hidden"
    >
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-honey/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-honey/30 to-transparent" />

      <div className="scrolling-text flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`mx-8 text-sm uppercase tracking-[0.35em] ${
              item === "✦"
                ? "text-honey font-body text-xs"
                : "text-vanilla/50 font-body font-light"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default OGMarquee;
