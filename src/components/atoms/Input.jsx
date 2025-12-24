/**
 * Input Atom
 * Styled input field used in forms (Newsletter, etc.)
 */
export default function Input({
    type = 'text',
    value,
    onChange,
    placeholder,
    required = false,
    className = '',
    variant = 'default',
    ...props
}) {
    const baseStyles = 'w-full px-6 py-4 focus:outline-none transition-colors text-sm';

    const variants = {
        default: 'bg-white border border-gray-200 text-[var(--color-primary)] placeholder:text-gray-400 focus:border-[var(--color-primary)]',
        dark: 'bg-white/10 border border-white/30 text-white placeholder:text-white/50 focus:border-white',
    };

    return (
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        />
    );
}
