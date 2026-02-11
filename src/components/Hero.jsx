import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

function Hero() {
  return (
    <div className="hero-section">

      {/* Parallax Background */}
      <div className="hero-bg"></div>

      <div className="container text-center hero-content">

        {/* 🔥 Logo with rotating glow */}
        <div className="logo-wrapper">
          <div className="logo-glow"></div>

          <motion.img
            src="https://dummyimage.com/200x200/10b981/ffffff.png?text=Food+Logo"
            alt="Restaurant Logo"
            className="hero-logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </div>

        {/* Gradient + Typing Effect */}
        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-title"
        >
          <span className="gradient-text">
            <Typewriter
              words={[
                "Fresh & Hygienic Food",
                "Delivered in 30 Minutes",
                "Made With Love 🌿"
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="hero-subtitle"
        >
          Restaurant Quality • Homemade Feel • 1000+ Happy Customers
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hero-cta"
        >
          <a href="tel:+919876543210" className="hero-btn primary">
            📞 Call Now
          </a>

          <a
            href="https://wa.me/919876543210?text=Hi%20I%20want%20to%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn secondary"
          >
            💬 WhatsApp Order
          </a>
        </motion.div>

        {/* Scroll Down Arrow */}
        <div className="scroll-indicator">
          <span></span>
        </div>

      </div>
    </div>
  );
}

export default Hero;
