// import { motion } from "framer-motion";
// import { FaLeaf, FaUtensils, FaTruck, FaRupeeSign, FaShieldAlt } from "react-icons/fa";

// function WhyChooseUs() {
//   const features = [
//     {
//       icon: <FaLeaf />,
//       title: "Fresh Ingredients",
//       desc: "We use farm-fresh ingredients for authentic taste."
//     },
//     {
//       icon: <FaUtensils />,
//       title: "Hygienic Kitchen",
//       desc: "Prepared in a fully sanitized & safe kitchen."
//     },
//     {
//       icon: <FaTruck />,
//       title: "Fast Delivery",
//       desc: "Hot & fresh food delivered within 30-40 mins."
//     },
//     {
//       icon: <FaRupeeSign />,
//       title: "Affordable Prices",
//       desc: "Premium quality food at pocket-friendly prices."
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: "Contactless Delivery",
//       desc: "Safe doorstep delivery with zero contact."
//     }
//   ];

//   return (
//     <div className="why-section py-5">
//       <div className="container text-center">
//         <motion.h2
//           initial={{ opacity: 0, y: -40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="mb-5 text-white"
//         >
//           Why Choose Us
//         </motion.h2>

//         <div className="row">
//           {features.map((item, index) => (
//             <motion.div
//               key={index}
//               className="col-lg-4 col-md-6 mb-4"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.2 }}
//               whileHover={{ y: -10 }}
//             >
//               <div className="feature-card p-4">
//                 <div className="icon-box">{item.icon}</div>
//                 <h5 className="mt-3">{item.title}</h5>
//                 <p>{item.desc}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default WhyChooseUs;

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { FaLeaf, FaTruck, FaStar, FaClock } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaLeaf />,
      title: "Fresh Ingredients",
      desc: "Only fresh & high quality ingredients used."
    },
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      desc: "Hot & fresh delivery within minutes."
    },
    {
      icon: <FaStar />,
      title: "Top Rated",
      desc: "Loved by hundreds of happy customers."
    }
  ];

  const stats = [
    { value: 1000, label: "Orders Delivered +" },
    { value: 4.8, label: "Customer Rating" },
    { value: 30, label: "Min Avg Delivery" }
  ];

  return (
    <div className="why-green-section py-5 position-relative overflow-hidden">

      {/* Floating Particles */}
      <div className="particles"></div>

      <div className="container text-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-5"
        >
          Why Choose Us
        </motion.h2>

        {/* Feature Cards */}
        <div className="row mb-5">
          {features.map((item, index) => (
            <motion.div
              key={index}
              className="col-md-4 mb-4"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="green-card p-4">
                <div className="icon-circle">{item.icon}</div>
                <h5 className="mt-3">{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <div className="row">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="col-md-4"
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="stat-box">
                <h3>
                  <CountUp end={stat.value} duration={2} />
                  {stat.value === 4.8 ? "⭐" : "+"}
                </h3>
                <p>{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default WhyChooseUs;


