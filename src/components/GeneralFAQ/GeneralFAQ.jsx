import React, { useState } from 'react';
import './GeneralFAQ.css';
import defaultFaqData from '../../data/GeneralFaqData';

const GeneralFAQ = ({ tripFaqs }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Use provided tripFaqs or fall back to default categorized data
  // Handle both flat array of {question, answer} and categorized default structure
  const renderData = tripFaqs ? [{ category: "Trip FAQs", questions: tripFaqs }] : defaultFaqData;

  return (
    <section className="general-faq-section">
      <div className="container">
        <div className="sec-intro">
          <h2 className="section-title">Common Questions</h2>
          <div className="sec-ornament">
            <span />
            <span className="orn-diamond">◆</span>
            <span />
          </div>
        </div>
        <div className="faq-grid">
          {renderData.map((category, catIdx) => (
            <div key={catIdx} className="faq-category">
              {category.category !== "Trip FAQs" && (
                <h3 className="category-title">{category.category}</h3>
              )}
              {category.questions.map((item, qIdx) => {
                const uniqueIndex = `${catIdx}-${qIdx}`;
                const isActive = activeIndex === uniqueIndex;
                return (
                  <div key={qIdx} className={`faq-item ${isActive ? 'active' : ''}`}>
                    <div 
                      className="faq-question" 
                      onClick={() => toggleAccordion(uniqueIndex)}
                    >
                      <span>{item.question}</span>
                      <i className={`faq-icon ${isActive ? 'rotate' : ''}`}>+</i>
                    </div>
                    <div className="faq-answer">
                      <p style={{ whiteSpace: 'pre-line' }}>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GeneralFAQ;
