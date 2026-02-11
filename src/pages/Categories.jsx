import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import './Categories.css';

const Categories = () => {
    const { categories, selectedCategory, setSelectedCategory, getFilteredProducts } = useProducts();
    const filteredProducts = getFilteredProducts();

    const handleCategoryClick = (slug) => {
        setSelectedCategory(slug);
    };

    return (
        <section id="categories" className="categories-section">
            <div className="container">
                <div className="section-header">
                    <h2>Shop by Category</h2>
                    <p>Browse our curated collections across different categories</p>
                </div>

                <div className="category-filters">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            className={`category-btn ${selectedCategory === category.slug ? 'active' : ''}`}
                            onClick={() => handleCategoryClick(category.slug)}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                <div className="products-grid">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <div className="no-products">
                            <p>No products found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Categories;
