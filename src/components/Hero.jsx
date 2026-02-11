import './Hero.css';

const Hero = () => {
    const scrollToProducts = () => {
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero">
            <div className="hero-background">
                <div className="hero-gradient"></div>
                <div className="hero-pattern"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title animate-slideUp">
                            Discover Premium
                            <span className="text-gradient"> Products</span>
                        </h1>
                        <p className="hero-description animate-slideUp" style={{ animationDelay: '0.1s' }}>
                            Elevate your lifestyle with our curated collection of premium electronics,
                            fashion, and lifestyle products. Experience shopping reimagined.
                        </p>
                        <div className="hero-actions animate-slideUp" style={{ animationDelay: '0.2s' }}>
                            <button className="btn btn-primary btn-lg" onClick={scrollToProducts}>
                                <span>Shop Now</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </button>
                            <button className="btn btn-secondary btn-lg" onClick={scrollToProducts}>
                                Explore Collection
                            </button>
                        </div>

                        <div className="hero-stats animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                            <div className="stat">
                                <div className="stat-value">500+</div>
                                <div className="stat-label">Premium Products</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">50K+</div>
                                <div className="stat-label">Happy Customers</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">4.9</div>
                                <div className="stat-label">Average Rating</div>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual animate-scaleIn" style={{ animationDelay: '0.2s' }}>
                        <div className="visual-card card-glass">
                            <div className="visual-icon">🎁</div>
                            <h3>Premium Quality</h3>
                            <p>Handpicked products from top brands</p>
                        </div>
                        <div className="visual-card card-glass" style={{ animationDelay: '0.3s' }}>
                            <div className="visual-icon">🚚</div>
                            <h3>Fast Delivery</h3>
                            <p>Free shipping on orders over ₹49</p>
                        </div>
                        <div className="visual-card card-glass" style={{ animationDelay: '0.4s' }}>
                            <div className="visual-icon">🔒</div>
                            <h3>Secure Checkout</h3>
                            <p>100% secure payment processing</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
