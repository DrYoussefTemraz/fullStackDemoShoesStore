import { Header, Footer } from '../organisms';

/**
 * MainLayout Template
 * Main page layout with Header and Footer
 */
export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen">
            <Header />
            <main>{children}</main>
            <Footer />
        </div>
    );
}
