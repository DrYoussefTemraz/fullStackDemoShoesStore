import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, User, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { Logo, Badge, IconButton } from '../atoms';
import { NavLink } from '../molecules';
import { navigation } from '../../data/navigation';

/**
 * Header Organism
 * Main navigation header with transparent/solid scroll effect
 */
export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'bg-white shadow-md text-[var(--color-primary)]'
                    : 'bg-transparent text-white'
                }`}
        >
            {/* Top Bar */}
            <div className={`border-b transition-colors duration-500 ${isScrolled ? 'border-gray-100' : 'border-white/20'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-14">
                        {/* Left icons */}
                        <div className="flex items-center gap-4">
                            <IconButton icon={Search} isScrolled={isScrolled} ariaLabel="Search" />
                            <IconButton
                                icon={MapPin}
                                isScrolled={isScrolled}
                                ariaLabel="Store locator"
                                className="hidden sm:flex items-center gap-1 text-xs tracking-wider"
                            >
                                <span>STORES</span>
                            </IconButton>
                        </div>

                        {/* Logo */}
                        <Logo />

                        {/* Right icons */}
                        <div className="flex items-center gap-4">
                            <IconButton
                                icon={User}
                                isScrolled={isScrolled}
                                ariaLabel="Account"
                                className="hidden sm:block"
                            />
                            <div className="relative">
                                <IconButton
                                    icon={ShoppingBag}
                                    isScrolled={isScrolled}
                                    ariaLabel="Shopping bag"
                                />
                                <Badge count={0} isScrolled={isScrolled} />
                            </div>
                            <IconButton
                                icon={mobileMenuOpen ? X : Menu}
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                isScrolled={isScrolled}
                                ariaLabel="Menu"
                                className="lg:hidden"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop Navigation */}
            <nav className={`hidden lg:block border-b transition-colors duration-500 ${isScrolled ? 'border-gray-100' : 'border-white/20'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ul className="flex items-center justify-center gap-8 h-12">
                        {Object.entries(navigation).map(([key, item]) => (
                            <NavLink
                                key={key}
                                item={item}
                                isActive={activeDropdown === key}
                                isScrolled={isScrolled}
                                onMouseEnter={() => setActiveDropdown(key)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            />
                        ))}
                        <li>
                            <a
                                href="#"
                                className={`text-xs tracking-widest uppercase transition-colors py-3 ${isScrolled ? 'hover:text-[var(--color-accent)]' : 'hover:text-white/70'
                                    }`}
                            >
                                About
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b border-gray-100 overflow-hidden text-[var(--color-primary)]"
                    >
                        <nav className="max-w-7xl mx-auto px-4 py-4">
                            {Object.entries(navigation).map(([key, item]) => (
                                <div key={key} className="border-b border-gray-100 last:border-0">
                                    <button
                                        className="w-full flex items-center justify-between py-3 text-sm tracking-wider uppercase"
                                        onClick={() => setActiveDropdown(activeDropdown === key ? null : key)}
                                    >
                                        {item.title}
                                        <ChevronDown
                                            size={16}
                                            className={`transition-transform ${activeDropdown === key ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    <AnimatePresence>
                                        {activeDropdown === key && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="overflow-hidden"
                                            >
                                                {item.categories.map((category) => (
                                                    <a
                                                        key={category.name}
                                                        href={category.href}
                                                        className="block py-2 pl-4 text-sm text-gray-600 hover:text-[var(--color-accent)]"
                                                    >
                                                        {category.name}
                                                    </a>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
