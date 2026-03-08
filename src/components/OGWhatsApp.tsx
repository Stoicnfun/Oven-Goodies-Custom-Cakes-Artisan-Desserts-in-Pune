import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

const OGWhatsApp = () => {
  const [hovered, setHovered] = useState(false);
  const phone = "919766644202";
  const message = encodeURIComponent("Hi! I'd like to order a cake from Oven Goodies 🎂");
  const url = `https://wa.me/${phone}?text=${message}`;

  return (
    <motion.div
      className="fixed bottom-8 left-8 z-50 flex items-end gap-3"
      initial={{ opacity: 0, scale: 0, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 20 }}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -10, scale: 0.9 }}
            className="bg-vanilla rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-xl border border-butter/60 max-w-[200px]"
          >
            <p className="text-cocoa font-body text-sm font-semibold">Order on WhatsApp!</p>
            <p className="text-warmgray font-body text-xs mt-0.5">Cakes, brownies & more 🍰</p>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300"
        style={{ background: "#25D366" }}
      >
        <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-honey border-2 border-vanilla animate-pulse" />
      </a>
    </motion.div>
  );
};

export default OGWhatsApp;
