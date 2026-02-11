import { motion } from "framer-motion";

function Offers() {
  return (
    <div className="offers-section py-5 position-relative overflow-hidden">

      <div className="container">
        <motion.div
          className="offer-card text-center text-white p-5"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Floating Discount Badge */}
          <div className="discount-badge">
            20% OFF
          </div>

          <h2 className="mb-3">Special Launch Offer 🎉</h2>

          <p className="lead mb-2">
            Get <strong>20% OFF</strong> on your first order
          </p>

          <p className="mb-4">
            🚚 Free Delivery on orders above <strong>₹299</strong>
          </p>

          <motion.a
            href="https://wa.me/919876543210?text=Hi%20I%20want%20to%20claim%2020%25%20offer"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light btn-lg order-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Order Now
          </motion.a>
        </motion.div>
      </div>

      {/* Background Glow Effect */}
      <div className="offer-glow"></div>

    </div>
  );
}

export default Offers;
