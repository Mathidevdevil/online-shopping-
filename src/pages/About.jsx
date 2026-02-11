import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="about-content">
                    <div className="about-header">
                        <h1>About ShopHub</h1>
                        <p className="about-subtitle">Your Premium Online Shopping Destination</p>
                    </div>

                    <div className="about-grid">
                        <div className="about-card">
                            <div className="about-icon">🎯</div>
                            <h3>Our Mission</h3>
                            <p>
                                To provide customers with a seamless online shopping experience,
                                offering premium quality products at competitive prices with exceptional service.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-icon">✨</div>
                            <h3>Quality First</h3>
                            <p>
                                Every product in our catalog is carefully curated and verified for quality.
                                We partner only with trusted brands and manufacturers.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-icon">🚀</div>
                            <h3>Fast Delivery</h3>
                            <p>
                                Experience lightning-fast delivery across India. Free shipping on orders
                                above ₹999 with tracking available for all orders.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-icon">💯</div>
                            <h3>Customer Satisfaction</h3>
                            <p>
                                With over 50,000 happy customers and a 4.9 average rating,
                                customer satisfaction is at the heart of everything we do.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-icon">🔒</div>
                            <h3>Secure Shopping</h3>
                            <p>
                                Shop with confidence using our 100% secure payment gateway.
                                Your data is encrypted and protected at all times.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="about-icon">🎁</div>
                            <h3>Easy Returns</h3>
                            <p>
                                Not satisfied? No problem! Enjoy hassle-free returns within 30 days
                                with full refund guarantee on all products.
                            </p>
                        </div>
                    </div>

                    <div className="about-stats">
                        <div className="stat-box">
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Premium Products</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-number">50K+</div>
                            <div className="stat-label">Happy Customers</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-number">4.9</div>
                            <div className="stat-label">Average Rating</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Customer Support</div>
                        </div>
                    </div>

                    <div className="about-cta">
                        <h2>Ready to Start Shopping?</h2>
                        <p>Explore our collection of premium products today!</p>
                        <a href="/" className="btn btn-primary btn-lg">
                            Browse Products
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
