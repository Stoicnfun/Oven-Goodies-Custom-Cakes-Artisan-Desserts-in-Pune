const TFWMarquee = () => (
  <section id="marquee" className="bg-noir py-4 overflow-hidden">
    <div className="scrolling-text whitespace-nowrap flex">
      {[...Array(2)].map((_, i) => (
        <span key={i} className="font-body text-champagne/50 text-xs uppercase tracking-[0.4em] mx-8">
          Macarons · Cupcakes · Tiramisu · Opera Cake · Eggs Benedict · Belgian Hot Chocolate · 
          French Pastries · Caramel Cappuccino · Rum Balls · Christadam · Bailey's Cheesecake · 
          Blueberry Pancakes · Goat Cheese Salad · Pork Ribs · Vietnamese Coffee · 
          Macarons · Cupcakes · Tiramisu · Opera Cake · Eggs Benedict · Belgian Hot Chocolate · 
          French Pastries · Caramel Cappuccino · Rum Balls · Christadam · Bailey's Cheesecake · 
          Blueberry Pancakes · Goat Cheese Salad · Pork Ribs · Vietnamese Coffee · 
        </span>
      ))}
    </div>
  </section>
);

export default TFWMarquee;
