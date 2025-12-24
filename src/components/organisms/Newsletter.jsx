import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { Button, Input } from '../atoms';

/**
 * Newsletter Organism
 * Email signup section
 */
export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setEmail('');
            setTimeout(() => setIsSubmitted(false), 3000);
        }
    };

    return (
        <section className="bg-gradient-luxury py-20 md:py-28">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl mx-auto px-4 text-center text-white"
            >
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4">
                    Join the <span className="italic">House</span>
                </h2>
                <p className="text-white/70 mb-8 max-w-xl mx-auto">
                    Subscribe to receive exclusive updates on new collections, special events, and the stories behind our craft.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <div className="relative flex-1">
                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            variant="dark"
                        />
                    </div>
                    <Button type="submit" variant="light">
                        {isSubmitted ? (
                            <>
                                <CheckCircle size={16} />
                                Subscribed
                            </>
                        ) : (
                            <>
                                Subscribe
                                <Send size={14} />
                            </>
                        )}
                    </Button>
                </form>

                <p className="text-white/50 text-xs mt-6">
                    By subscribing, you agree to our Privacy Policy and consent to receive updates.
                </p>
            </motion.div>
        </section>
    );
}
