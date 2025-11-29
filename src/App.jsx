import React, { useState, useEffect } from "react";
import Categories from "./components/ui/Categories";
import Menu from "./components/ui/Menu";
import Logo from "./components/shared/Logo"; // Import the SVG logo component
import Footer from "./components/layout/Footer"; // Import the Footer component
import './App.css';

// Function to convert USD prices to INR
const convertPriceToINR = (usdPrice) => {
  const price = parseFloat(usdPrice);
  // Convert USD to INR (approx 83 INR per USD)
  let inrPrice = Math.round(price * 83);
  
  // Round to nearest hundred for realistic pricing
  inrPrice = Math.round(inrPrice / 100) * 100;
  
  // Ensure minimum price of 200
  return Math.max(200, inrPrice);
};

const allCategories = ["all", "breakfast", "lunch", "shakes"];

const App = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [categories] = useState(allCategories);
  const [selectedOrder, setSelectedOrder] = useState([]);
  const [isOrdering, setIsOrdering] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [cart, setCart] = useState([]); // Cart state

  // 1. getMenu() - Fetch menu items from JSON
  const getMenu = async () => {
    try {
      const response = await fetch('https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json');
      const data = await response.json();
      setMenuItems(data);
      setAllItems(data);
      return data;
    } catch (error) {
      console.error("Error fetching menu:", error);
      // Fallback to empty array if fetch fails
      return [];
    }
  };

  // Run getMenu on component mount
  useEffect(() => {
    getMenu();
  }, []);

  // Filter items by category
  const filterItems = (categoryName) => {
    if (categoryName === "all") {
      setMenuItems(allItems);
    } else {
      const newItems = allItems.filter((item) => item.category === categoryName);
      setMenuItems(newItems);
    }
  };

  // Add item to cart
  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  // 2. TakeOrder() - Returns promise, takes 2500ms, selects 3 random burgers
  const TakeOrder = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Use items from cart if available, otherwise select random items
        let orderItems;
        if (cart.length > 0) {
          orderItems = cart;
        } else {
          // Fallback to random selection if cart is empty
          const randomItems = [];
          const availableItems = [...allItems];
          
          for (let i = 0; i < 3 && availableItems.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * availableItems.length);
            randomItems.push(availableItems[randomIndex]);
            availableItems.splice(randomIndex, 1);
          }
          orderItems = randomItems;
        }
        
        resolve(orderItems);
      }, 2500);
    });
  };

  // 3. orderPrep() - Returns promise, takes 1500ms
  const orderPrep = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ order_status: true, paid: false });
      }, 1500);
    });
  };

  // 4. payOrder() - Returns promise, takes 1000ms
  const payOrder = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ order_status: true, paid: true });
      }, 1000);
    });
  };

  // 5. thankyouFnc() - Alert message after payment
  const thankyouFnc = () => {
    alert("Thank you for eating with us today!");
  };

  // Handle complete order flow with promise chaining using async/await
  const handleOrder = async () => {
    try {
      setIsOrdering(true);

      // Step 1: Take Order
      console.log("Taking order...");
      const order = await TakeOrder();
      setSelectedOrder(order);
      console.log("Order taken:", order);

      // Step 2: Prepare Order
      console.log("Preparing order...");
      const prepStatus = await orderPrep();
      console.log("Order prepared:", prepStatus);

      // Step 3: Pay for Order
      console.log("Processing payment...");
      const paymentStatus = await payOrder();
      console.log("Payment processed:", paymentStatus);

      // Step 4: Thank you message
      if (paymentStatus.paid) {
        thankyouFnc();
        setIsOrdering(false);
        setSelectedOrder([]);
        setCart([]); // Clear cart after successful order
      }
    } catch (error) {
      console.error("Error in order process:", error);
      alert("Sorry, there was an error processing your order. Please try again.");
      setIsOrdering(false);
    }
  };

  return (
    <div id="main">
      <div className="app-wrapper">
        {showLanding ? (
          // Landing Page
          <div className="landing-page">
            <header className="header">
              <div className="logo-section">
                <div className="logo">
                  <Logo size={80} /> {/* Use SVG logo component */}
                </div>
                <div className="restaurant-info">
                  <h1>Restaurant Menu</h1>
                  <p className="slogan">Delicious Food, Exceptional Service</p>
                </div>
              </div>

              <div className="header-buttons">
                <button className="btn-signup">Sign Up</button>
                <button className="btn-login">Login</button>
                <div className="cart-icon">🛒 ({cart.length})</div>
              </div>
            </header>

            <aside className="sidebar">
              <h3>Quick Links</h3>
              <ul>
                <li>1. Home</li>
                <li>2. Your Orders</li>
                <li>3. Wallet</li>
                <li>4. Profile</li>
                <li>5. Logout</li>
              </ul>

              <h3 style={{ marginTop: '2rem' }}>More About Us</h3>
              <ul>
                <li>1. Our blog</li>
                <li>2. Upcoming Dishes</li>
                <li>3. Our Story</li>
                <li>4. Social Media Links</li>
              </ul>
            </aside>

            <section className="hero-banner">
              <div className="banner-content">
                <h2 className="chef-special">CHEF SPECIAL</h2>
                <h1 className="delicious-text">Delicious</h1>
                <h1 className="food-menu-text">FOOD MENU</h1>
                <div className="contact-info">
                  <p className="phone">9388229388</p>
                  <p className="tagline">JUST AMAZING TASTY FOOD</p>
                </div>
              </div>
              <div className="discount-badge">
                <span className="upto">UPTO</span>
                <span className="percentage">50%</span>
                <span className="off">OFF</span>
              </div>
              <div className="delivery-info">
                <h2>24/7</h2>
                <p>Home delivery</p>
              </div>
            </section>

            <main className="content-section">
              <section className="menu section">
                <div className="title">
                  <h2>Featured Menu</h2>
                  <div className="underline"></div>
                </div>

                <Categories categories={categories} filterItems={filterItems} />

                <Menu items={menuItems.slice(0, 3)} onAddToCart={addToCart} cart={cart} />

                <button className="see-more-btn" onClick={() => setShowLanding(false)}>
                  See Full Menu →
                </button>
              </section>

              <div className="order-section">
                <button
                  onClick={handleOrder}
                  className="order-btn"
                  disabled={isOrdering || (cart.length === 0 && !isOrdering)}
                >
                  {isOrdering ? 'Processing Order...' : cart.length > 0 ? `Place Order (${cart.length} items)` : 'Place Order'}
                </button>

                {isOrdering && selectedOrder.length > 0 && (
                  <div className="order-status">
                    <h3>Your Order:</h3>
                    {selectedOrder.map((item, index) => (
                      <p key={index}>
                        {item.name} {item.quantity ? `(x${item.quantity})` : ''} - ₹ {convertPriceToINR(item.price)}
                      </p>
                    ))}
                    <p>Processing your order...</p>
                  </div>
                )}
              </div>
            </main>
            
            <Footer /> {/* Add Footer component */}
          </div>
        ) : (
          // Menu Page (Full Menu)
          <div className="menu-page">
            <header className="header">
              <div className="logo-section">
                <div className="logo">
                  <Logo size={80} /> {/* Use SVG logo component */}
                </div>
                <div className="restaurant-info">
                  <h1>Restaurant Menu</h1>
                  <p className="slogan">Delicious Food, Exceptional Service</p>
                </div>
              </div>

              <div className="header-buttons">
                <button className="btn-signup">Sign Up</button>
                <button className="btn-login">Login</button>
                <div className="cart-icon">🛒 ({cart.length})</div>
              </div>
            </header>

            <aside className="sidebar">
              <h3>Quick Links</h3>
              <ul>
                <li onClick={() => setShowLanding(true)}>1. Home</li>
                <li>2. Your Orders</li>
                <li>3. Wallet</li>
                <li>4. Profile</li>
                <li>5. Logout</li>
              </ul>

              <h3 style={{ marginTop: '2rem' }}>More About Us</h3>
              <ul>
                <li>1. Our blog</li>
                <li>2. Upcoming Dishes</li>
                <li>3. Our Story</li>
                <li>4. Social Media Links</li>
              </ul>
            </aside>

            <main className="content-section">
              <section className="menu section">
                <div className="title">
                  <h2>Our Full Menu</h2>
                  <div className="underline"></div>
                </div>

                <Categories categories={categories} filterItems={filterItems} />

                <Menu items={menuItems} onAddToCart={addToCart} cart={cart} />
              </section>

              <div className="order-section">
                <button
                  onClick={handleOrder}
                  className="order-btn"
                  disabled={isOrdering || (cart.length === 0 && !isOrdering)}
                >
                  {isOrdering ? 'Processing Order...' : cart.length > 0 ? `Place Order (${cart.length} items)` : 'Place Order'}
                </button>

                {isOrdering && selectedOrder.length > 0 && (
                  <div className="order-status">
                    <h3>Your Order:</h3>
                    {selectedOrder.map((item, index) => (
                      <p key={index}>
                        {item.name} {item.quantity ? `(x${item.quantity})` : ''} - ₹ {convertPriceToINR(item.price)}
                      </p>
                    ))}
                    <p>Processing your order...</p>
                  </div>
                )}
              </div>
            </main>
            
            <Footer /> {/* Add Footer component */}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;