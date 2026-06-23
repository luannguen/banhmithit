import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { motion } from "framer-motion";

export const HeroSection = () => {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex flex-col md:flex-row items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <Stars radius={50} depth={50} count={3000} factor={3} saturation={0.5} fade speed={1.5} />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-left pointer-events-none">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-tight"
          >
            Savor The <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-rose-500">
              Heritage
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-xl md:text-2xl text-neutral-300 max-w-lg font-light leading-relaxed"
          >
            Experience the culinary masterpiece of Vietnam. Artisanal baguettes, slow-roasted meats, and vibrant fresh herbs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex gap-4 pointer-events-auto"
          >
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-black font-bold text-lg hover:scale-105 transition-transform duration-200 shadow-[0_0_20px_rgba(249,115,22,0.4)]">
              Order Now
            </button>
            <button className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors duration-200">
              Our Menu
            </button>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          className="w-full md:w-1/2 relative"
        >
          {/* Subtle glow behind image */}
          <div className="absolute inset-0 bg-orange-500/20 blur-[100px] rounded-full" />
          <img 
            src="/hero.png" 
            alt="Premium Banh Mi" 
            className="relative z-10 w-full h-auto object-cover rounded-3xl shadow-2xl border border-white/10"
          />
        </motion.div>
      </div>
    </div>
  );
};
