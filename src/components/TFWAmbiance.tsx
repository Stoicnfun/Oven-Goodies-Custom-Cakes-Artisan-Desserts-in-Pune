import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import terraceImg from "@/assets/tfw-terrace.jpg";
import heroImg from "@/assets/tfw-hero.jpg";

const TFWAmbiance = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ambiance" ref={ref}>
      {/* Full-width parallax */}
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img src={terraceImg} alt="French Window terrace" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 overlay-french" />
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1 }}
          className="relative z-10 text-center px-6 max-w-3xl">
          <p className="font-body text-champagne text-xs uppercase tracking-[0.5em] mb-6">L'Ambiance</p>
          <h2 className="font-display text-5xl md:text-7xl text-pearl font-light leading-[0.95] mb-8">
            Where Every Moment
            <br />
            <span className="italic font-normal text-champagne">Feels Parisian</span>
          </h2>
          <p className="font-body text-pearl/60 text-lg leading-relaxed font-light max-w-xl mx-auto">
            Two branches in Koregaon Park — one cozy and intimate, the other lavishly spacious. 
            Indoor elegance meets outdoor charm with climbing roses, marble tables, 
            and the quiet murmur of a café that knows how to slow time.
          </p>
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="bg-noir py-16 px-6">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { num: "4.6★", label: "Zomato Rating" },
            { num: "1800+", label: "Reviews" },
            { num: "#3", label: "Bakery in Pune" },
            { num: "₹700", label: "For Two" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}>
              <p className="font-display text-3xl md:text-4xl text-champagne font-light">{s.num}</p>
              <p className="font-body text-pearl/40 text-xs uppercase tracking-[0.2em] mt-2">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TFWAmbiance;
