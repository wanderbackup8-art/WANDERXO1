import { useState } from "react";
import faqData from "../../data/GeneralFaqData";
import "./Faq.css";

function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Flatten the categorized data into a single list for the original design
  const allFaqs = faqData.reduce((acc, category) => {
    return [...acc, ...category.questions];
  }, []);

  const filteredFaqs = allFaqs.filter(item =>
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="faq-page">
      <h1>Frequently Asked Questions</h1>

      <div className="faq-search-container">
        <input
          type="text"
          placeholder="Search for answers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="faq-search-input"
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="faq-container">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <span>{item.question}</span>
                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>

              {activeIndex === index && (
                <div className="faq-answer">
                  {item.answer}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="no-results">No matching questions found for "{searchTerm}"</div>
        )}
      </div>
    </div>
  );
}

export default Faq;

