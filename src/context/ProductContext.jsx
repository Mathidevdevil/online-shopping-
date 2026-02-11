import { createContext, useContext, useState } from 'react';
import { products as initialProducts, categories } from '../data/products';

const ProductContext = createContext();

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error('useProducts must be used within ProductProvider');
    }
    return context;
};

export const ProductProvider = ({ children }) => {
    const [products] = useState(initialProducts);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const getFilteredProducts = () => {
        let filtered = products;

        // Filter by category
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(
                product => product.category.toLowerCase() === selectedCategory.toLowerCase()
            );
        }

        // Filter by search query
        if (searchQuery.trim()) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        return filtered;
    };

    const getProductById = (id) => {
        return products.find(product => product.id === parseInt(id));
    };

    const getFeaturedProducts = (count = 8) => {
        // Return products with highest ratings
        return [...products]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, count);
    };

    const getRelatedProducts = (productId, count = 4) => {
        const product = getProductById(productId);
        if (!product) return [];

        // Get products from the same category, excluding the current product
        return products
            .filter(p => p.category === product.category && p.id !== productId)
            .slice(0, count);
    };

    const value = {
        products,
        categories,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        getFilteredProducts,
        getProductById,
        getFeaturedProducts,
        getRelatedProducts
    };

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    );
};
