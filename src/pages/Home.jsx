import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import './Home.css';

const Home = () => {
    const { getFeaturedProducts } = useProducts();
    const featuredProducts = getFeaturedProducts();

    return (
        <div className="home-page">
            <Hero />

            <section id="products" className="products-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Featured Products</h2>
                        <p>Discover our handpicked selection of premium products</p>
                    </div>

                    <div className="products-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
