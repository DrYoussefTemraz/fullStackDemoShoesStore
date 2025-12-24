/**
 * IconButton Atom
 * Icon-only button used in navigation (Search, User, Cart, Menu)
 */
export default function IconButton({
    icon: Icon,
    onClick,
    className = '',
    isScrolled = true,
    size = 18,
    ariaLabel,
    children,
    ...props
}) {
    const baseStyles = 'p-2 transition-colors';
    const colorStyles = isScrolled
        ? 'hover:text-[var(--color-accent)]'
        : 'hover:text-white/70';

    return (
        <button
            onClick={onClick}
            className={`${baseStyles} ${colorStyles} ${className}`}
            aria-label={ariaLabel}
            {...props}
        >
            {Icon && <Icon size={size} />}
            {children}
        </button>
    );
}
