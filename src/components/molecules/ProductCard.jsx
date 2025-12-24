import { motion } from 'framer-motion';

/**
 * ProductCard Molecule
 * Product display card with image, name, price, and hover effects
 */
export default function ProductCard({ product, variants }) {
    return (
        <motion.article
            variants={variants}
            className="group cursor-pointer"
        >
            {/* Image Container */}
            <div className="relative overflow-hidden aspect-[4/5] mb-6 bg-[var(--color-background-alt)]">
                <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                />
                {/* Quick View Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <span className="bg-white text-[var(--color-primary)] px-6 py-3 text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Quick View
                    </span>
                </div>
                {/* Category Badge */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] tracking-widest uppercase">
                    {product.category}
                </span>
            </div>

            {/* Product Info */}
            <div className="text-center">
                <h3 className="font-serif text-xl mb-1 group-hover:text-[var(--color-accent)] transition-colors">
                    {product.name}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                    {product.description}
                </p>
                <p className="text-sm font-medium tracking-wide">
                    {product.price}
                </p>
            </div>
        </motion.article>
    );
}
