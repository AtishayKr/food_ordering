import { useState } from "react";

const faqData = [
  {
    question: "⏱ What is the delivery time?",
    answer: "Delivery usually takes 30-40 minutes depending on your location."
  },
  {
    question: "🌿 Are your ingredients hygienic?",
    answer: "Yes! We use fresh, high-quality ingredients prepared in a fully hygienic kitchen."
  },
  {
    question: "💳 What payment methods are accepted?",
    answer: "We accept UPI, Credit/Debit Cards, Net Banking & Cash on Delivery."
  },
  {
    question: "🚚 Do you offer free delivery?",
    answer: "Yes! Free delivery on orders above ₹299."
  },
  {
    question: "📍 Which areas do you deliver to?",
    answer: "We currently deliver within a 10km radius from our outlet."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="faq-section py-5">
      <div className="container">
        <h2 className="text-center faq-title mb-4">
          ❓ Frequently Asked Questions
        </h2>

        <div className="faq-box">
          {faqData.map((item, index) => (
            <div key={index} className="faq-item">
              <button
                className={`faq-question ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                {item.question}
                <span className="arrow">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? "show" : ""
                }`}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="contact-cta mt-5 text-center">
  <div className="cta-card">
    <h3>Still Have Questions?</h3>
    <p>Our support team is here to help you 7 days a week.</p>

    <div className="cta-buttons">
      <a href="tel:+919999999999" className="cta-btn primary">
        📞 Call Us
      </a>

      <a href="/contact" className="cta-btn secondary">
        💬 Contact Us
      </a>
    </div>
  </div>
</div>


      {/* Floating background particles */}
      <div className="faq-particles"></div>
    </div>
  );
}

export default FAQ;
