import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";
import products from "./data";

function App() {
  const availableBrands = ["All", ...new Set(products.map((p) => p.brand))];

  const [shoppingCart, setShoppingCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBrand, setFilterBrand] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [favoritesVisible, setFavoritesVisible] = useState(false);
  const [cartVisible, setCartVisible] = useState(false);
  const [darkTheme, setDarkTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme === "dark" : true;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkTheme ? "dark" : "light");
    localStorage.setItem("theme", darkTheme ? "dark" : "light");
  }, [darkTheme]);

  useEffect(() => {
    if (cartVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [cartVisible]);

  function switchTheme() {
    setDarkTheme(!darkTheme);
  }

  function handleAddToCart(product) {
    const existingProduct = shoppingCart.find((item) => item.id === product.id);
    if (existingProduct) {
      setShoppingCart(
        shoppingCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setShoppingCart([...shoppingCart, { ...product, quantity: 1 }]);
    }
  }

  function handleRemoveFromCart(productId) {
    setShoppingCart(shoppingCart.filter((item) => item.id !== productId));
  }

  function handleQuantityChange(productId, newQuantity) {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setShoppingCart(
        shoppingCart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  }

  const itemsInCart = shoppingCart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = shoppingCart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function handleToggleFavorite(productID) {
    if (favorites.includes(productID)) {
      setFavorites(favorites.filter((id) => id !== productID));
    } else {
      setFavorites([...favorites, productID]);
    }
  }

  function scrollToHome() {
    setCartVisible(false);
    setFavoritesVisible(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scrollToProducts() {
    setCartVisible(false);
    setFavoritesVisible(false);
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  let displayProducts = products.filter((product) => {
    const matchesSearchTerm =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBrandFilter =
      filterBrand === "All" || product.brand === filterBrand;

    return matchesSearchTerm && matchesBrandFilter;
  });

  if (sortOption === "price-low") {
    displayProducts = [...displayProducts].sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-high") {
    displayProducts = [...displayProducts].sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating") {
    displayProducts = [...displayProducts].sort((a, b) => b.rating - a.rating);
  } else if (sortOption === "name") {
    displayProducts = [...displayProducts].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOption === "popularity") {
    displayProducts = [...displayProducts].sort((a, b) => b.rating - a.rating);
  } else if (sortOption === "discount") {
    displayProducts = [...displayProducts].sort((a, b) => {
      const discountA = a.discount ? parseFloat(a.discount.replace(/% OFF/g, "")) : 0;
      const discountB = b.discount ? parseFloat(b.discount.replace(/% OFF/g, "")) : 0;
      return discountB - discountA;
    });
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <a 
            href="#home" 
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              scrollToHome();
            }}
          >
            <span className="logo-icon">★</span>
            DigitalMart
          </a>

          <ul className="nav-links">
            <li>
              <a 
                href="#home" 
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHome();
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#products" 
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToProducts();
                }}
              >
                Products
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Deals
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                About
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button 
              className="nav-btn theme-toggle"
              onClick={switchTheme}
              title={darkTheme ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkTheme ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2"></path>
                  <path d="M12 20v2"></path>
                  <path d="m4.93 4.93 1.41 1.41"></path>
                  <path d="m17.66 17.66 1.41 1.41"></path>
                  <path d="M2 12h2"></path>
                  <path d="M20 12h2"></path>
                  <path d="m6.34 17.66-1.41 1.41"></path>
                  <path d="m19.07 4.93-1.41 1.41"></path>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            <button 
              className="nav-btn cart-btn"
              onClick={() => {
                setFavoritesVisible(!favoritesVisible);
                setCartVisible(false);
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {favorites.length > 0 && <span className="cart-count">{favorites.length}</span>}
            </button>

            <button 
              className="nav-btn cart-btn"
              onClick={() => {
                setCartVisible(!cartVisible);
                setFavoritesVisible(false);
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {itemsInCart > 0 && <span className="cart-count">{itemsInCart}</span>}
            </button>

            <button className="nav-btn">Sign in</button>
            <button className="nav-btn primary">Shop Now</button>
          </div>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-tag">Latest Collection 2025</p>
          <h1 className="hero-title">
            Premium Technology <br />
            <span className="hero-highlight">Elevated Experience</span>
          </h1>
          <p className="hero-description">
            Explore cutting-edge devices for the modern lifestyle.
          </p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })}>Browse Collection</button>
            <button className="btn-secondary">Discover More</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">15K+</span>
            <span className="stat-label">Satisfied Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">600+</span>
            <span className="stat-label">Premium Products</span>
          </div>
          <div className="stat">
            <span className="stat-number">25+</span>
            <span className="stat-label">Years Excellence</span>
          </div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">
            Browse our curated selection of premium technology
          </p>
        </div>

        <div className="filter-controls">
          <div className="filter-group">
          <input
            type="text"
            placeholder="Search products or brands..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Brands</option>
            {availableBrands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          </div>

          <div className="filter-group">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="filter-select"
          >
            <option value="default">Sort By</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
            <option value="popularity">Popularity</option>
            <option value="discount">Discount</option>
            <option value="name">Name</option>
          </select>
        </div>
        </div>


        {favoritesVisible && favorites.length > 0 && (
          <div className="wishlist-section">
            <h3 className="wishlist-section-title">Your Favorites ({favorites.length} items)</h3>
            <div className="wishlist-items">
              {products
                .filter((product) => favorites.includes(product.id))
                .map((item) => (
                  <ProductCard
                    key={item.id}
                    id={item.id}
                    image={item.image}
                    name={item.name}
                    price={item.price}
                    originalPrice={item.originalPrice}
                    discount={item.discount}
                    rating={item.rating}
                    isBestSeller={item.isBestSeller}
                    isWishlisted={true}
                    onAddToCart={() => handleAddToCart(item)}
                    onToggleWishlist={handleToggleFavorite}
                  />
                ))}
            </div>
          </div>
        )}

        {favoritesVisible && favorites.length === 0 && (
          <div className="empty-wishlist">
            <p>Your favorites list is empty. Add items by clicking the heart icon</p>
          </div>
        )}

        {!favoritesVisible && (
          <div className="product-grid">
          {displayProducts.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              image={item.image}
              name={item.name}
              price={item.price}
              originalPrice={item.originalPrice}
              discount={item.discount}
              rating={item.rating}
              isBestSeller={item.isBestSeller}
              isWishlisted={favorites.includes(item.id)}
              onAddToCart={() => handleAddToCart(item)}
              onToggleWishlist={handleToggleFavorite}
            />
          ))}
          </div>
        )}
      </section>

      {cartVisible && (
        <>
          <div className="sidebar-overlay" onClick={() => setCartVisible(false)}></div>
          <div className="cart-sidebar">
            <div className="cart-sidebar-header">
              <h2 className="cart-sidebar-title">Shopping Cart</h2>
              <button className="cart-sidebar-close" onClick={() => setCartVisible(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            
            <div className="cart-sidebar-content">
              {itemsInCart > 0 ? (
                <>
                  <div className="cart-sidebar-items">
                    {shoppingCart.map((item) => (
                      <div key={item.id} className="cart-sidebar-item">
                        <img src={item.image} alt={item.name} className="cart-sidebar-item-image" />
                        <div className="cart-sidebar-item-details">
                          <h4 className="cart-sidebar-item-name">{item.name}</h4>
                          <p className="cart-sidebar-item-price">₹ {item.price.toFixed(2)}</p>
                          <div className="cart-sidebar-item-controls">
                            <button
                              className="cart-sidebar-quantity-btn"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            >
                              −
                            </button>
                            <span className="cart-sidebar-quantity">{item.quantity}</span>
                            <button
                              className="cart-sidebar-quantity-btn"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                            <button
                              className="cart-sidebar-remove-btn"
                              onClick={() => handleRemoveFromCart(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        <div className="cart-sidebar-item-total">
                          ₹ {(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-sidebar-summary">
                    <div className="cart-sidebar-summary-row">
                      <span className="cart-sidebar-total-label">Total:</span>
                      <span className="cart-sidebar-total">₹ {cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="cart-sidebar-checkout-btn">Checkout</button>
                  </div>
                </>
              ) : (
                <div className="cart-sidebar-empty">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  <p>Your cart is empty</p>
                  <p className="cart-sidebar-empty-subtitle">Add items to get started</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <footer className="footer">
        <p>&copy; 2024 DigitalMart. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
