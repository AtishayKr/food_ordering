import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function BusinessHours() {
  const openingHour = 11;     // 11 AM
  const closingHour = 23.5;   // 11:30 PM

  const [isOpen, setIsOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [holidayMode, setHolidayMode] = useState(false);

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const hours = now.getHours() + now.getMinutes() / 60;

      setCurrentTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );

      if (holidayMode) {
        setIsOpen(true);
        setTimeLeft("");
        return;
      }

      const open = hours >= openingHour && hours <= closingHour;
      setIsOpen(open);

      if (open) {
        const closingTime = new Date();
        closingTime.setHours(Math.floor(closingHour));
        closingTime.setMinutes((closingHour % 1) * 60);

        const diff = closingTime - now;

        if (diff > 0) {
          const hrs = Math.floor(diff / (1000 * 60 * 60));
          const mins = Math.floor((diff / (1000 * 60)) % 60);
          setTimeLeft(`${hrs}h ${mins}m`);
        }
      }
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, [holidayMode]);

  const closingSoon =
    isOpen &&
    timeLeft &&
    parseInt(timeLeft) <= 1; // less than 1hr

  return (
    <div className="business-section py-5 position-relative overflow-hidden">
      <div className="container text-center">

        <motion.div
          className="business-card-pro"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h3>⏰ Business Hours</h3>
          <p className="business-time">11:00 AM – 11:30 PM</p>
          <p>Open 7 Days</p>

          {/* Live Status */}
          <div className={`status-badge ${isOpen ? "open" : "closed"}`}>
            {holidayMode
              ? "🏖 Holiday Mode"
              : isOpen
              ? "🟢 Open Now"
              : "🔴 Closed"}
          </div>

          {/* Countdown */}
          {isOpen && (
            <p className="countdown">
              ⏳ Closes in: <strong>{timeLeft}</strong>
            </p>
          )}

          {/* Closing Soon Warning */}
          {closingSoon && (
            <p className="closing-warning">
              ⚠ Closing Soon! Order Fast
            </p>
          )}

          {/* Delivery Status */}
          <p className="delivery-status">
            {isOpen
              ? "🚚 Delivery Available"
              : "📅 Pre-Order Available"}
          </p>

          {/* CTA Auto Change */}
          <button className="cta-btn">
            {isOpen ? "Order Now" : "Pre-Order"}
          </button>

          <p className="current-time mt-3">
            Current Time: {currentTime}
          </p>

        </motion.div>
      </div>

      <div className="business-glow"></div>
    </div>
  );
}

export default BusinessHours;
