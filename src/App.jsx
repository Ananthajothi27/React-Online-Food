// App.jsx
import { useState } from "react";
import "./App.css";

export default function App() {
  // Food menu items
  const menu = [
    { id: 1, name: "Pizza", price: 250 },
    { id: 2, name: "Burger", price: 150 },
    { id: 3, name: "Pasta", price: 200 },
    { id: 4, name: "Sandwich", price: 120 },
    { id: 5, name: "French Fries", price: 100 }
  ];

  const [cart, setCart] = useState([]);

  // Add to cart function
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  // Remove from cart function
  const removeFromCart = (id) => {
    setCart(cart.filter((item, index) => index !== id));
  };

  // Total bill
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">
      <h1>🍴 Online Food Ordering System</h1>
      
      <div className="container">
        {/* Menu Section */}
        <div className="menu">
          <h2>Menu</h2>
          {menu.map((item) => (
            <div key={item.id} className="card">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>

        {/* Cart Section */}
        <div className="cart">
          <h2>🛒 Cart</h2>
          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <>
              <ul>
                {cart.map((item, index) => (
                  <li key={index}>
                    {item.name} - ₹{item.price} 
                    <button onClick={() => removeFromCart(index)}>❌</button>
                  </li>
                ))}
              </ul>
              <h3>Total: ₹{total}</h3>
              <button className="orderBtn">Place Order</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
