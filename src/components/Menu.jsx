import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Menu() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const categories = {
    "🥗 Starters": [
      { name: "Paneer Tikka", price: "₹199", type: "veg" },
      { name: "Chicken Wings", price: "₹249", type: "nonveg" },
    ],
    "🍛 Main Course": [
      { name: "Paneer Butter Masala", price: "₹229", type: "veg" },
      { name: "Chicken Curry", price: "₹269", type: "nonveg" },
    ],
    "🍚 Biryani": [
      { name: "Veg Biryani", price: "₹179", type: "veg" },
      { name: "Chicken Biryani", price: "₹249", type: "nonveg" },
    ],
    "🍰 Desserts": [
      { name: "Gulab Jamun", price: "₹99", type: "veg" },
      { name: "Ice Cream", price: "₹89", type: "veg" },
    ],
  };

  return (
    <div className="menu-section py-5">
      <div className="container">
        <h2 className="text-center menu-title mb-5">🌿 Our Fresh Menu</h2>

        {Object.entries(categories).map(([category, items], i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="mb-5"
          >
            <h4 className="category-title mb-4">{category}</h4>

            <div className="row">
              {items.map((item, index) => (
                <motion.div
                  key={index}
                  className="col-md-4 col-sm-6 mb-4"
                  whileHover={{ scale: 1.05 }}
                >
                  {loading ? (
                    <div className="menu-card shimmer"></div>
                  ) : (
                    <div className="menu-card">

                      {/* Veg / NonVeg Badge */}
                      <span
                        className={`food-badge-menu ${
                          item.type === "veg" ? "veg" : "nonveg"
                        }`}
                      ></span>
                                          {/* <div className={`food-badge ${item.type}`}>
                      {item.type === "veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                    </div> */}

                      <h5>{item.name}</h5>
                      <p className="price">{item.price}</p>

                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="order-btn"
                      >
                        Order Now
                      </a>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="menu-particles"></div>
    </div>
  );
}

export default Menu;
