import { Leaf } from "lucide-react";

const DohitiFooter = () => {
  return (
    <footer className="gradient-forest py-12 px-6">
      <div className="container mx-auto text-center">
        <a href="#home" className="font-display text-3xl text-linen">
          dohiti<span className="text-terracotta">.</span>
        </a>
        <p className="font-body text-wheat/50 text-sm mt-4 max-w-md mx-auto">
          A handcrafted bakehouse in Viman Nagar, Pune. 
          Seasonal bakes, warm hospitality, and a garden to unwind in.
        </p>
        <div className="w-12 h-px bg-wheat/20 mx-auto my-6" />
        <p className="font-body text-wheat/35 text-xs flex items-center justify-center gap-1">
          Baked with <Leaf className="w-3 h-3 text-primary" /> in Pune
        </p>
      </div>
    </footer>
  );
};

export default DohitiFooter;
