import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SocialLinks, FooterColumn } from '../molecules';
import { footerLinks } from '../../data/navigation';

/**
 * Footer Organism
 * Site footer with navigation and contact info
 */
export default function Footer() {
    return (
        <footer className="bg-[var(--color-primary)] text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h3 className="font-serif text-2xl tracking-widest mb-6">
                                FULLSTACK - GROUPWORK
                            </h3>
                            <p className="text-white/60 text-sm mb-6 max-w-xs">
                                Makers of the finest English handmade shoes since 1879. Every pair crafted in our Northampton factory with unwavering dedication to quality.
                            </p>

                            {/* Contact Info */}
                            <div className="space-y-3 text-sm text-white/60">
                                <div className="flex items-center gap-3">
                                    <MapPin size={16} />
                                    <span>Perry Street, Northampton, NN1 4PR</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone size={16} />
                                    <span>+44 (0)1604 632 831</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail size={16} />
                                    <span>enquiries@example.com</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([key, section], index) => (
                        <FooterColumn key={key} section={section} index={index} />
                    ))}
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        {/* Social Links */}
                        <SocialLinks />

                        {/* Copyright */}
                        <p className="text-xs text-white/40 text-center">
                            © 2025 FullStack - GroupWork. All rights reserved.
                        </p>

                        {/* Legal Links */}
                        <div className="flex items-center gap-4 text-xs text-white/40">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
