import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * NavLink Molecule
 * Navigation link with dropdown support
 */
export default function NavLink({
    item,
    isActive,
    isScrolled = true,
    onMouseEnter,
    onMouseLeave,
}) {
    const hoverStyles = isScrolled
        ? 'hover:text-[var(--color-accent)]'
        : 'hover:text-white/70';

    return (
        <li
            className="relative"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <button
                className={`flex items-center gap-1 text-xs tracking-widest uppercase transition-colors py-3 ${hoverStyles}`}
            >
                {item.title}
                <ChevronDown
                    size={12}
                    className={`transition-transform ${isActive ? 'rotate-180' : ''}`}
                />
            </button>

            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 bg-white shadow-lg border border-gray-100 min-w-[200px] py-4"
                    >
                        {item.categories.map((category) => (
                            <a
                                key={category.name}
                                href={category.href}
                                className="block px-6 py-2 text-sm text-gray-700 hover:text-[var(--color-accent)] hover:bg-gray-50 transition-colors"
                            >
                                {category.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </li>
    );
}
