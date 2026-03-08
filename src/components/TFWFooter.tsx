import { Heart } from "lucide-react";

const TFWFooter = () => (
  <footer className="gradient-noir py-14 px-6">
    <div className="container mx-auto text-center">
      <a href="#home" className="inline-block">
        <span className="font-display text-3xl font-light text-pearl tracking-wider">The French</span>
        <span className="font-display text-3xl italic text-champagne ml-2">Window</span>
      </a>
      <p className="font-body text-pearl/40 text-sm mt-5 max-w-md mx-auto font-light leading-relaxed">
        Pune's beloved French patisserie. Where every macaron is a little love letter 
        and every visit is a Parisian escape.
      </p>
      <div className="w-12 h-px bg-champagne/20 mx-auto my-6" />
      <p className="font-body text-pearl/30 text-xs flex items-center justify-center gap-1.5">
        Fait avec <Heart className="w-3 h-3 fill-rose text-rose" /> à Koregaon Park
      </p>
    </div>
  </footer>
);

export default TFWFooter;
