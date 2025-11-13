import React, { useState } from "react";
import "./Products.css";

import prod1 from "./assets/prod1.jpg";
import prod2 from "./assets/prod2.jpg";
import prod3 from "./assets/prod3.jpg";
import prod4 from "./assets/prod4.jpg";
import prod5 from "./assets/prod5.jpg";
import prod6 from "./assets/prod6.jpg";
import prod7 from "./assets/prod7.jpg";
import prod8 from "./assets/prod8.jpg";
import prod9 from "./assets/prod9.jpg";
import prod10 from "./assets/prod10.jpg";

function Products() {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const products = [
    { id: 1, image: prod1 },
    { id: 2, image: prod2 },
    { id: 3, image: prod3 },
    { id: 4, image: prod4 },
    { id: 5, image: prod5 },
    { id: 6, image: prod6 },
    { id: 7, image: prod7 },
    { id: 8, image: prod8 },
    { id: 9, image: prod9 },
    { id: 10, image: prod10 },
  ];

  return (
    <div className="products-container">
      {/* HERO SECTION */}
      <section className="products-hero">
        <div className="products-hero-text">
          <h1>Welcome to Doctor EC Optical Clinic!</h1>
          <p>
            Discover a wide range of quality eyeglasses, contact lenses, and
            eyewear accessories designed to match your style and vision needs.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTER SECTION */}
      <section className="category-bar">
        {/* Dropdowns - left side */}
        <div className="category-container">
          <select className="category-select">
            <option value="">All Categories</option>
            <option value="eyeglasses">Eyeglasses</option>
            <option value="contacts">Contact Lenses</option>
            <option value="accessories">Accessories</option>
          </select>
          <select className="category-select">
            <option value="">Brand</option>
            <option value="rayban">Ray-Ban</option>
            <option value="oakley">Oakley</option>
            <option value="gucci">Gucci</option>
          </select>
          <select className="category-select">
            <option value="">Type</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
          </select>
        </div>

        {/* Search Box - right side */}
        <div className="search-box">
          <input type="text" placeholder="Search products..." />
        </div>
      </section>

      {/* PRICE RANGE SECTION */}
      <section className="price-range-section">
        <h3>PRICE RANGE</h3>
        <div className="price-input-container">
          <input
            type="text"
            placeholder="MIN"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <span>—</span>
          <input
            type="text"
            placeholder="MAX"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section">
        <h2>PRODUCTS</h2>
        <div className="products-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={`Product ${item.id}`} />
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-section">
        <p>© 2025 Doctor EC Optical Clinic. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Products;
