import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * FeaturedStory Organism
 * Brand storytelling section with image and text
 */
export default function FeaturedStory() {
    return (
        <section className="bg-[var(--color-background-alt)] py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=80"
                                alt="Craftsman working on shoes"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-[var(--color-accent)] -z-10 hidden lg:block" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:pl-8"
                    >
                        <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-text-muted)] mb-4">
                            Heritage & Craftsmanship
                        </p>
                        <h2 className="font-serif text-4xl md:text-5xl font-light mb-6 leading-tight">
                            100% Made in
                            <span className="italic block">England</span>
                        </h2>
                        <div className="space-y-4 text-[var(--color-text-muted)] mb-8">
                            <p>
                                In a world of smoke and mirrors, the three little words printed on every pair of our shoes mean exactly what they say. From the very first cut of leather to the final polish, every step takes place in our Northampton factory.
                            </p>
                            <p>
                                For over 145 years, we have been perfecting the art of shoemaking. Each pair passes through the hands of more than 200 skilled craftspeople, taking eight weeks to complete using traditional Goodyear welted construction.
                            </p>
                        </div>
                        <a
                            href="#"
                            className="inline-flex items-center gap-3 text-sm tracking-widest uppercase group"
                        >
                            <span className="border-b border-[var(--color-primary)] pb-1 group-hover:border-[var(--color-accent)] transition-colors">
                                Discover Our Story
                            </span>
                            <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
