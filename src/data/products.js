// Mock product data for the e-commerce store
export const products = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    category: "Electronics",
    price: 24899,
    rating: 4.8,
    reviews: 1247,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and exceptional sound quality.",
    features: ["Active Noise Cancellation", "30hr Battery", "Premium Sound", "Comfortable Fit"],
    inStock: true
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    category: "Electronics",
    price: 33199,
    rating: 4.6,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    description: "Advanced smartwatch with health tracking, GPS, and seamless smartphone integration.",
    features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "7-Day Battery"],
    inStock: true
  },
  {
    id: 3,
    name: "Premium Leather Backpack",
    category: "Fashion",
    price: 15769,
    rating: 4.9,
    reviews: 634,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    description: "Handcrafted genuine leather backpack with laptop compartment and premium finishing.",
    features: ["Genuine Leather", "Laptop Sleeve", "Multiple Pockets", "Durable"],
    inStock: true
  },
  {
    id: 4,
    name: "4K Ultra HD Camera",
    category: "Electronics",
    price: 107899,
    rating: 4.7,
    reviews: 456,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80",
    description: "Professional-grade mirrorless camera with 4K video recording and advanced autofocus.",
    features: ["4K Video", "24MP Sensor", "Fast Autofocus", "Weather Sealed"],
    inStock: true
  },
  {
    id: 5,
    name: "Designer Sunglasses",
    category: "Fashion",
    price: 20749,
    rating: 4.5,
    reviews: 723,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
    description: "Luxury polarized sunglasses with UV protection and timeless design.",
    features: ["UV Protection", "Polarized Lenses", "Premium Frame", "Case Included"],
    inStock: true
  },
  {
    id: 6,
    name: "Mechanical Keyboard RGB",
    category: "Electronics",
    price: 13279,
    rating: 4.8,
    reviews: 1089,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    description: "Premium mechanical gaming keyboard with customizable RGB lighting and tactile switches.",
    features: ["Mechanical Switches", "RGB Lighting", "Programmable Keys", "Durable Build"],
    inStock: true
  },
  {
    id: 7,
    name: "Minimalist Wallet",
    category: "Fashion",
    price: 6639,
    rating: 4.6,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80",
    description: "Sleek minimalist wallet with RFID protection and premium leather construction.",
    features: ["RFID Protection", "Slim Design", "Premium Leather", "Card Slots"],
    inStock: true
  },
  {
    id: 8,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 10789,
    rating: 4.7,
    reviews: 1456,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    description: "Waterproof portable speaker with 360° sound and 20-hour battery life.",
    features: ["Waterproof", "360° Sound", "20hr Battery", "Compact Design"],
    inStock: true
  },
  {
    id: 9,
    name: "Running Shoes Elite",
    category: "Fashion",
    price: 12449,
    rating: 4.9,
    reviews: 2134,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    description: "High-performance running shoes with responsive cushioning and breathable design.",
    features: ["Responsive Cushioning", "Breathable Mesh", "Lightweight", "Durable Sole"],
    inStock: true
  },
  {
    id: 10,
    name: "Wireless Charging Pad",
    category: "Electronics",
    price: 4149,
    rating: 4.4,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1591290619762-c588f7e8e2c4?w=500&q=80",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    features: ["Fast Charging", "Universal Compatibility", "LED Indicator", "Sleek Design"],
    inStock: true
  },
  {
    id: 11,
    name: "Yoga Mat Premium",
    category: "Lifestyle",
    price: 5809,
    rating: 4.8,
    reviews: 945,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80",
    description: "Extra-thick yoga mat with superior grip and eco-friendly materials.",
    features: ["Extra Thick", "Non-Slip Surface", "Eco-Friendly", "Carrying Strap"],
    inStock: true
  },
  {
    id: 12,
    name: "Stainless Steel Water Bottle",
    category: "Lifestyle",
    price: 2904,
    rating: 4.7,
    reviews: 1823,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    description: "Insulated stainless steel bottle keeps drinks cold for 24 hours or hot for 12 hours.",
    features: ["Double Insulated", "24hr Cold", "Leak Proof", "BPA Free"],
    inStock: true
  }
];

export const categories = [
  { id: 1, name: "All Products", slug: "all" },
  { id: 2, name: "Electronics", slug: "electronics" },
  { id: 3, name: "Fashion", slug: "fashion" },
  { id: 4, name: "Lifestyle", slug: "lifestyle" }
];
