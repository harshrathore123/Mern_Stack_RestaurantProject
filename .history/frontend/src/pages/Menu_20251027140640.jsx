import React from "react";
import "./Menu.css";

export default function Menu() {
  const menuData = [
    {
      category: "Starters",
      items: [
        { name: "Garlic Bread", price: "₹120", desc: "Crispy toasted bread with garlic butter." },
        { name: "Cheese Balls", price: "₹150", desc: "Golden fried cheese-filled snacks." },
      ],
    },
    {
      category: "Main Course",
      items: [
        { name: "Grilled Chicken", price: "₹350", desc: "Herb-marinated chicken with lemon and rosemary." },
        { name: "Paneer Butter Masala", price: "₹280", desc: "Rich and creamy tomato gravy with soft paneer cubes." },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Chocolate Lava Cake", price: "₹180", desc: "Warm cake with molten chocolate center." },
        { name: "Gulab Jamun", price: "₹100", desc: "Soft and juicy milk-based Indian sweet." },
      ],
    },
    {
      category: "Beverages",
      items: [
        { name: "Cold Coffee", price: "₹120", desc: "Chilled creamy coffee with ice and whipped cream." },
        { name: "Lemon Mojito", price: "₹110", desc: "Refreshing mint and lemon soda drink." },
      ],
    },
  ];

  return (
    <div className="menu-container">
      {/* Hero Section */}
      <div className="menu-hero">
        <img
          src="https://images.unsplash.com/photo-1605478902879-1c9361f85e1d"
          alt="Menu Banner"
          className="menu-hero-image"
        />
        <h1 className="menu-heading">Our Menu</h1>
      </div>

      {/* Menu Content */}
      <div className="menu-content">
        {menuData.map((section, index) => (
          <div key={index} className="menu-section">
            <h2 className="menu-category">{section.category}</h2>
            <div className="menu-items">
              {section.items.map((item, i) => (
                <div key={i} className="menu-item-card">
                  <div className="menu-item-header">
                    <h3 className="menu-item-name">{item.name}</h3>
                    <span className="menu-item-price">{item.price}</span>
                  </div>
                  <p className="menu-item-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
