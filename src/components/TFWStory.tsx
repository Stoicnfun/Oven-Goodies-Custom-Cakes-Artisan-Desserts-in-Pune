import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PawPrint, Award, Heart } from "lucide-react";
import terraceImg from "@/assets/tfw-terrace.jpg";

const TFWStory = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="section-padding bg-background overflow-hidden" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9 }}>
            <p className="font-body text-rose text-xs uppercase tracking-[0.4em] mb-4">Notre Histoire</p>
            <div className="rose-line-left mb-10" />
            <h2 className="font-display text-4xl md:text-6xl text-foreground font-light leading-[1.1] mb-8">
              A French Dream in
              <br />
              <span className="italic text-rose font-normal">Koregaon Park</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-5 font-light">
              Born from the shared passion of <strong className="font-medium text-foreground">Babita & Robin</strong>, 
              The French Window Patisserie brings the soul of a Parisian café to the quiet lanes of 
              Koregaon Park. Every recipe is crafted with love — from the delicate macarons to the 
              six-layered Kaina chocolate cake.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-10 font-light">
              With two branches — one intimate, one lavish — both offering indoor and outdoor seating, 
              TFW has become Pune's go-to haven for those who appreciate the finer things. And yes, 
              Gucci the resident pup might just greet you at the door.
            </p>

            <div className="flex flex-wrap gap-8">
              {[
                { icon: Award, label: "#3 Bakery in Pune" },
                { icon: PawPrint, label: "Dog Friendly" },
                { icon: Heart, label: "4.6★ on Zomato" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-blush flex items-center justify-center">
                      <Icon className="w-5 h-5 text-rose" />
                    </div>
                    <span className="font-body text-sm text-foreground">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}
            className="relative">
            <div className="img-frame">
              <img src={terraceImg} alt="French Window Patisserie terrace with roses and string lights" className="w-full h-[550px] object-cover" />
            </div>
            <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.5 }}
              className="absolute -bottom-8 -left-8 gradient-noir text-pearl p-6 rounded-xl shadow-2xl hidden lg:block">
              <p className="font-display text-4xl font-light">1800+</p>
              <p className="font-body text-xs uppercase tracking-widest text-champagne mt-1">Dining Reviews</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TFWStory;
