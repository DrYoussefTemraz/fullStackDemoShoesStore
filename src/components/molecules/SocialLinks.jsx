import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const defaultLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
];

/**
 * SocialLinks Molecule
 * Social media icon links
 */
export default function SocialLinks({
    links = defaultLinks,
    className = ''
}) {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            {links.map((social) => (
                <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="p-2 text-white/60 hover:text-white transition-colors"
                >
                    <social.icon size={18} />
                </a>
            ))}
        </div>
    );
}
