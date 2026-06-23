import { motion } from "framer-motion";

const ingredients = [
  {
    name: "Artisan Baguette",
    desc: "Baked fresh daily, shatteringly crisp on the outside, airy and soft inside.",
    delay: 0
  },
  {
    name: "House Pate",
    desc: "Rich, savory liver pate crafted with traditional French techniques and local spices.",
    delay: 0.2
  },
  {
    name: "Fresh Herbs",
    desc: "Vibrant cilantro, crisp cucumber, and fiery jalapeños for the perfect balance.",
    delay: 0.4
  }
];

export const Ingredients = () => {
  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-900/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">The Anatomy of <br/> <span className="text-orange-400">Perfection</span></h2>
          <p className="text-neutral-400 text-lg mb-10 leading-relaxed">
            A great Banh Mi is more than just a sandwich; it's a carefully orchestrated balance of textures and temperatures. We source only the finest ingredients to honor this culinary tradition.
          </p>
          
          <div className="space-y-8">
            {ingredients.map((item, i) => (
              <motion.div 
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: item.delay }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0 border border-orange-500/20">
                  <span className="text-orange-400 font-bold text-xl">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-neutral-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 h-[600px] bg-neutral-900 rounded-3xl overflow-hidden border border-white/10 relative group"
        >
          {/* We can use another AI generated image here, or the cold cuts one */}
          <img 
            src="/cold_cuts.png" 
            alt="Ingredients" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <p className="text-white font-medium tracking-widest uppercase text-sm">Finest Quality</p>
            <p className="text-2xl font-bold text-white mt-1">Zero Compromises</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
