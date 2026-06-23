import { motion } from "framer-motion";
import { useProducts } from "../../features/products/hooks/useProducts";
import type { ProductDTO } from "../../features/products/data/types";

const ProductCard = ({ product, index }: { product: ProductDTO; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ y: -10 }}
      className="group relative bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
      
      {/* Product Image */}
      <div className="relative h-72 w-full overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Tags */}
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          {product.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-xs text-white font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 p-6 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <h3 className="text-2xl font-bold text-white tracking-tight">{product.name}</h3>
          <span className="text-xl font-semibold text-orange-400">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
          </span>
        </div>
        <p className="text-neutral-400 text-sm leading-relaxed">
          {product.description}
        </p>
        
        <button className="mt-4 w-full py-3 rounded-xl bg-white/10 hover:bg-white text-white hover:text-black font-semibold transition-colors duration-300">
          Order Now
        </button>
      </div>
    </motion.div>
  );
};

export const ProductShowcase = () => {
  const { products, isLoading, error } = useProducts();

  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Masterpieces</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            Each Banh Mi is a symphony of textures and flavors, crafted with uncompromising passion.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="text-red-500 text-center">{error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
