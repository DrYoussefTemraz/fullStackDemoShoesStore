import { motion } from 'framer-motion';

/**
 * FooterColumn Molecule
 * Footer navigation column with title and links
 */
export default function FooterColumn({
    section,
    index = 0
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
        >
            <h4 className="text-xs tracking-widest uppercase mb-6">
                {section.title}
            </h4>
            <ul className="space-y-3">
                {section.links.map((link) => (
                    <li key={link.name}>
                        <a
                            href={link.href}
                            className="text-sm text-white/60 hover:text-white transition-colors"
                        >
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
}
