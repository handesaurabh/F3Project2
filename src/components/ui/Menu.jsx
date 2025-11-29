import React from "react";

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

const Menu = ({ items, onAddToCart, cart }) => {
    // Function to get item quantity in cart
    const getItemQuantity = (itemId) => {
        const item = cart.find(cartItem => cartItem.id === itemId);
        return item ? item.quantity : 0;
    };

    return (
        <div className="section-center">
            {items.map((menuItem) => {
                // Adjust for the actual JSON structure
                const { id, name, imgSrc, price } = menuItem;
                
                // Convert price to Indian Rupees
                const inrPrice = convertPriceToINR(price);
                
                // Get quantity of this item in cart
                const quantity = getItemQuantity(id);
                
                return (
                    <article
                        key={id}
                        className="menu-item"
                        data-test-id={`menu-item-${id}`}
                    >
                        <img src={imgSrc} alt={name} className="photo" />
                        <div className="item-info">
                            <header>
                                <h4>{name}</h4>
                                <h4 className="price">₹ {inrPrice}</h4>
                            </header>
                            <p className="item-text">
                                Delicious {name.toLowerCase()} served fresh and hot. 
                                Made with premium ingredients and our signature spices.
                            </p>
                            <div className="item-actions">
                                <button 
                                    className="add-to-cart-btn"
                                    onClick={() => onAddToCart(menuItem)}
                                >
                                    <span className="cart-icon">+</span>
                                    Add {quantity > 0 && `(${quantity})`}
                                </button>
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
};

export default Menu;