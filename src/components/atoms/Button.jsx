import { motion } from 'framer-motion';

/**
 * Button Atom
 * Reusable button component with primary/secondary variants
 */
export default function Button({
    children,
    variant = 'primary',
    className = '',
    href,
    type = 'button',
    onClick,
    disabled = false,
    ...props
}) {
    const baseStyles = 'inline-flex items-center justify-center gap-2 px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 border disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] hover:bg-transparent hover:text-[var(--color-primary)]',
        secondary: 'bg-transparent text-[var(--color-primary)] border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white',
        light: 'bg-white text-[var(--color-primary)] border-white hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)]',
        outline: 'bg-transparent text-white border-white hover:bg-white hover:text-[var(--color-primary)]',
    };

    const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

    if (href) {
        return (
            <motion.a
                href={href}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={combinedClassName}
                {...props}
            >
                {children}
            </motion.a>
        );
    }

    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={disabled}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={combinedClassName}
            {...props}
        >
            {children}
        </motion.button>
    );
}
