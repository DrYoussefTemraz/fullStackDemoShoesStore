/**
 * Logo Atom
 * Brand logo component
 */
export default function Logo({
    text = 'FullStack - GroupWork',
    className = ''
}) {
    return (
        <a href="/" className={`absolute left-1/2 transform -translate-x-1/2 ${className}`}>
            <h1 className="font-serif text-xl sm:text-2xl tracking-widest font-light">
                {text}
            </h1>
        </a>
    );
}
