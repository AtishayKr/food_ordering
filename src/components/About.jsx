import { useEffect, useState } from "react";

function About() {
  const [orders, setOrders] = useState(0);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    let orderCount = 0;
    let ratingCount = 0;

    const interval = setInterval(() => {
      if (orderCount < 1000) {
        orderCount += 25;
        setOrders(orderCount);
      }

      if (ratingCount < 4.8) {
        ratingCount += 0.1;
        setRating(ratingCount.toFixed(1));
      }

      if (orderCount >= 1000 && ratingCount >= 4.8) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-section py-5">
      <div className="container">
        <div className="about-card text-center">

          <h2 className="about-title">🌿 About Us</h2>

          <p className="about-text">
            Born in 2024, our kitchen focuses on delivering homemade-style
            food with restaurant-quality standards. We combine hygiene,
            freshness, and authentic flavors to create meals you love.
          </p>

          {/* Stats */}
          <div className="about-stats mt-4">
            <div className="stat-box">
              <h3>{orders}+</h3>
              <p>Orders Delivered</p>
            </div>

            <div className="stat-box">
              <h3>{rating} ⭐</h3>
              <p>Customer Rating</p>
            </div>

            <div className="stat-box">
              <h3>30 min</h3>
              <p>Fast Delivery</p>
            </div>
          </div>

        </div>
      </div>

      <div className="about-particles"></div>
    </div>
  );
}

export default About;
