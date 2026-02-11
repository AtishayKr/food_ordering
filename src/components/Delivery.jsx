import { motion } from "framer-motion";

function Delivery() {
  const areas = [
    { name: "Indirapuram", time: "25-30 min" },
    { name: "Noida Sector 62", time: "30-35 min" },
    { name: "Vaishali", time: "20-25 min" },
    { name: "Kaushambi", time: "25-30 min" },
  ];

  return (
    <div className="delivery-section py-5">
      <div className="container text-center">

        <motion.h2
          className="delivery-title mb-4"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🚚 We Deliver In
        </motion.h2>

        <div className="row justify-content-center">

          {areas.map((area, i) => (
            <motion.div
              key={i}
              className="col-md-3 col-sm-6 mb-4"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.07 }}
            >
              <div className="delivery-card">

                <div className="delivery-badge">
                  ⏱ {area.time}
                </div>

                <h5>✔ {area.name}</h5>

                <p>Fresh • Hygienic • Fast</p>

                <div className="delivery-ribbon">
                  30 Min Assured
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>

      <div className="delivery-particles"></div>
    </div>
  );
}

export default Delivery;
