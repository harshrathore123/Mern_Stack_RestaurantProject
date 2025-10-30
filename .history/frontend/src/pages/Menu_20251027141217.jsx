import React from "react";
import "./Menu.css";
import menuBg from "../../assets/IMAGE/menu-bg.jpg"; // optional background image

export default function Menu() {
  const menuData = [
    {
      category: "Starters",
      items: [
        { name: "Garlic Bread", price: "₹120", desc: "Crispy bread topped with garlic butter." },
        { name: "Cheese Balls", price: "₹150", desc: "Deep-fried cheese-filled snacks." },
      ],
    },
    {
      category: "Main Course",
      items: [
        { name: "Grilled Chicken", price: "₹350", desc: "Served with lemon and rosemary." },
        { name: "Paneer Butter Masala", price: "₹280", desc: "Rich tomato gravy with soft paneer cubes." },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Chocolate Lava Cake", price: "₹180", desc: "Warm cake with molten chocolate." },
        { name: "Gulab Jamun", price: "₹100", desc: "Sweet milk-based Indian dessert." },
      ],
    },
    {
      category: "Beverages",
      items: [
        { name: "Cold Coffee", price: "₹120", desc: "Creamy iced coffee topped with foam." },
        { name: "Lemon Mojito", price: "₹110", desc: "Refreshing lemon and mint drink." },
      ],
    },
  ];

  return (
    <div className="Menu_Container">
      <div className="Menu_Background">
        <img src={menuBg} alt="Menu Background" />
      </div>

      <div className="Menu_Content">
        <h1 className="Menu_Title">Our Menu</h1>

        {menuData.map((section, index) => (
          <div key={index} className="Menu_Section">
            <h2 className="Menu_Category">{section.category}</h2>
            <div className="Menu_Items">
              {section.items.map((item, i) => (
                <div key={i} className="Menu_Card">
                  <div className="Menu_Card_Header">
                    <h3>{item.name}</h3>
                    <span>{item.price}</span>
                  </div>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
