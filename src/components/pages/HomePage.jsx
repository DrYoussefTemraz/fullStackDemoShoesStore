import { Hero, ProductGrid, FeaturedStory, Newsletter } from '../organisms';

/**
 * HomePage Page
 * Main landing page with all sections
 */
export default function HomePage() {
    return (
        <>
            <Hero />
            <ProductGrid />
            <FeaturedStory />
            <Newsletter />
        </>
    );
}
