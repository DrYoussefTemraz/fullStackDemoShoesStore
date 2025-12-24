import { motion } from 'framer-motion';
import { Button, SectionTitle } from '../atoms';
import { ProductCard } from '../molecules';
import { products } from '../../data/products';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
};

/**
 * ProductGrid Organism
 * Product showcase section with animated grid
 */
export default function ProductGrid() {
    return (
        <section id="collections" className="py-20 md:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <SectionTitle
                    subtitle="New Arrivals"
                    title="Autumn / Winter 2025"
                    description="Discover our latest collection of handcrafted footwear, featuring waterproof leathers and robust winter soles, designed to withstand the elements without compromising on elegance."
                />

                {/* Product Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
                >
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            variants={itemVariants}
                        />
                    ))}
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-center mt-16"
                >
                    <Button variant="secondary" href="#">
                        View All Collection
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
