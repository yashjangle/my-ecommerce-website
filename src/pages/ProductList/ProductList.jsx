import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import './ProductList.css';
import { CartContext } from '../../CartContext';
import { allData } from "../../data/data";

const ProductList = () => {
    const { addToCart } = useContext(CartContext);

    const [search, setSearch] = useState("");
    const [priceSort, setPriceSort] = useState("");
    const [maxPrice, setMaxPrice] = useState(10000);
    const [ratingFilter, setRatingFilter] = useState(0);
    const [selectedCategories, setSelectedCategories] = useState([]);

    const categories = ["fragrances", "furniture", "groceries", "beauty"];

    const handleCategoryChange = (category) => {
        if (selectedCategories.includes(category)) {
            setSelectedCategories(selectedCategories.filter(c => c !== category));
        } else {
            setSelectedCategories([...selectedCategories, category]);
        }
    };

    // Filter products
    let filteredProducts = allData.products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategories.length ? selectedCategories.includes(product.category) : true;
        const matchesPrice = product.price <= maxPrice;
        const matchesRating = ratingFilter ? product.rating <= ratingFilter : true;
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    // Sort products
    if (priceSort === "highToLow") filteredProducts.sort((a, b) => b.price - a.price);
    if (priceSort === "lowToHigh") filteredProducts.sort((a, b) => a.price - b.price);

    return (
        <div className="product-page">
            {/* Sidebar */}
            <div className="sidebar">
                 <button 
        className="clear-btn"
        onClick={() => {
            setSearch("");
            setPriceSort("");
            setMaxPrice(10000);
            setRatingFilter(0);
            setSelectedCategories([]);
        }}
    >
        Clear
    </button>

                <h3>Price Sort</h3>
                <div>
                    <input type="radio" name="priceSort" value="highToLow" checked={priceSort === "highToLow"} onChange={(e) => setPriceSort(e.target.value)} /> High to Low
                </div>
                <div>
                    <input type="radio" name="priceSort" value="lowToHigh" checked={priceSort === "lowToHigh"} onChange={(e) => setPriceSort(e.target.value)} /> Low to High
                </div>

                <h3>Price Range</h3>
                <input type="range" min="0" max="10000" step="100" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
                <p>Up to ${maxPrice}</p>

                <h3>Ratings</h3>
                {[5,4,3,2].map(star => (
                    <div key={star}>
                        <input type="radio" name="rating" value={star} checked={ratingFilter === star} onChange={() => setRatingFilter(star)} /> {star} stars & below
                    </div>
                ))}

                <h3>Categories</h3>
                {categories.map(category => (
                    <div key={category}>
                        <input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => handleCategoryChange(category)} /> {category}
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Search Input */}
                <div className="search-bar">
                    <input type="text" placeholder="Search products by name..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>

                {/* Products Grid */}
                <div className="product-list">
                    {filteredProducts.length === 0 ? (
                        <p>No products found.</p>
                    ) : (
                        filteredProducts.map(product => (
                            <div className="product-card" key={product.id}>
                                <img src={product.thumbnail} alt={product.title} />
                                <h3>{product.title}</h3>
                                <p>${product.price}</p>
                                <p>⭐ {product.rating}</p>
                                <Link to={`/product/${product.id}`} className="details-btn">View Details</Link>
                                <button onClick={() => addToCart(product)}>Add to Cart</button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductList;
