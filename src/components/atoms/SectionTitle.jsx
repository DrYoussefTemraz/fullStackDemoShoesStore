import { motion } from 'framer-motion';

/**
 * SectionTitle Atom
 * Reusable section heading with subtitle, title, and description
 */
export default function SectionTitle({
    subtitle,
    title,
    description,
    className = '',
    align = 'center',
}) {
    const alignStyles = {
        center: 'text-center',
        left: 'text-left',
        right: 'text-right',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className={`mb-16 ${alignStyles[align]} ${className}`}
        >
            {subtitle && (
                <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-text-muted)] mb-4">
                    {subtitle}
                </p>
            )}
            {title && (
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-6">
                    {title}
                </h2>
            )}
            {description && (
                <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
                    {description}
                </p>
            )}
        </motion.div>
    );
}
