import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css"; // Create this CSS file for styling

function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  const items = [
    {
      img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop",
      name: "Chicken Biryani",
      price: 249,
      type: "non-veg",
    },
    {
      img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop",
      name: "Paneer Butter Masala",
      price: 199,
      type: "veg",
    },
    {
      img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=800&auto=format&fit=crop",
      name: "Tandoori Platter",
      price: 299,
      type: "non-veg",
    },
    {
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
      name: "Veg Thali",
      price: 199,
      type: "veg",
    },
  ];

  const phoneNumber = "919876543210";

  return (
    <div className="container my-5">

      <div className="gallery-section py-5 position-relative">
        <div className="container">
          <motion.h2
            className="text-center mb-5 gallery-title"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            🍽 Our Food Gallery
          </motion.h2>

          <div className="row">
            {items.map((item, index) => {
              const [loaded, setLoaded] = useState(false);

              return (
                <div key={index} className="col-md-3 col-sm-6 mb-4">
                  <motion.div
                    className="gallery-card"
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    onClick={() => setSelectedItem(item)}
                  >
                    {!loaded && <div className="shimmer"></div>}

                    <img
                      src={item.img}
                      alt={item.name}
                      onLoad={() => setLoaded(true)}
                      style={{ opacity: loaded ? 1 : 0 }}
                    />

                    {/* Veg / Non-Veg Badge */}
                    <div className={`food-badge ${item.type}`}>
                      {item.type === "veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                    </div>

                    <div className="overlay">
                      <h5>{item.name}</h5>
                      <p>₹{item.price}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Floating Particles */}
        <div className="gallery-particles"></div>
      </div>


      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="close-btn"
                onClick={() => setSelectedItem(null)}
              >
                ✖
              </button>

              <img src={selectedItem.img} alt={selectedItem.name} />

              <h4 className="mt-3">{selectedItem.name}</h4>
              <p className="price">{selectedItem.price}</p>

              <a
                href={`https://wa.me/${phoneNumber}?text=Hi%20I%20want%20to%20order%20${selectedItem.name}%20for%20₹${selectedItem.price}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success mt-2"
              >
                Order Now
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;
