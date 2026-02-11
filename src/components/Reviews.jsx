import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

function Reviews() {
  const reviews = [
    {
      text: "Best biryani in town! Absolutely delicious and fresh.",
      name: "Rohit Sharma",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      text: "Very hygienic packaging and super fast delivery.",
      name: "Priya Verma",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      text: "Affordable prices with premium taste. Loved it!",
      name: "Amit Patel",
      img: "https://randomuser.me/api/portraits/men/55.jpg",
    },
    {
      text: "Paneer butter masala was amazing!",
      name: "Sneha Kapoor",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  const [index, setIndex] = useState(0);
  const [rating, setRating] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Rating Counter Animation (0 → 4.8)
  useEffect(() => {
    let start = 0;
    const end = 4.8;
    const duration = 1000;
    const increment = end / (duration / 20);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setRating(start.toFixed(1));
    }, 20);

    return () => clearInterval(counter);
  }, []);

  return (
    <div className="reviews-section py-5">
      <div className="container text-center">

        {/* Google Style Rating Badge */}
        <div className="google-badge mb-4">
          <span className="google-logo">G</span>
          <span className="rating-number">{rating}</span>
          <span className="stars">★★★★★</span>
          <span className="total-reviews">(1,024 Reviews)</span>
        </div>

        <h2 className="review-title mb-5">What Our Customers Say</h2>

        {/* Swipe Support */}
        <div className="review-slider">

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className="review-card"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.x < -100) {
                  setIndex((prev) => (prev + 1) % reviews.length);
                } else if (info.offset.x > 100) {
                  setIndex((prev) =>
                    prev === 0 ? reviews.length - 1 : prev - 1
                  );
                }
              }}
            >
              <img
                src={reviews[index].img}
                alt={reviews[index].name}
                className="review-avatar"
              />
              <p className="review-text">"{reviews[index].text}"</p>
              <h6 className="review-name">{reviews[index].name}</h6>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}

export default Reviews;
