import { motion } from "framer-motion";

function FloatingButtons() {
  return (
    <div className="floating-buttons">

      {/* Call Button */}
      <motion.a
        href="tel:+919876543210"
        className="fab call-btn"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        📞
        <span className="tooltip">Call Now</span>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fab whatsapp-btn"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        💬
        <span className="tooltip">WhatsApp</span>
      </motion.a>

    </div>
  );
}

export default FloatingButtons;
