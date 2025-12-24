/**
 * Badge Atom
 * Small badge/counter component (e.g., cart count)
 */
export default function Badge({
    count = 0,
    isScrolled = true,
    className = ''
}) {
    const colorStyles = isScrolled
        ? 'bg-[var(--color-primary)] text-white'
        : 'bg-white text-[var(--color-primary)]';

    return (
        <span
            className={`absolute -top-1 -right-1 text-[10px] rounded-full w-4 h-4 flex items-center justify-center ${colorStyles} ${className}`}
        >
            {count}
        </span>
    );
}
