import React from 'react';
import Card from './Card';

const HonorSection = ({ honors }) => {
  return (
    <Card className="fade-in" delay={0.6}>
      <section id="honors">
        <h2>
          <i className="fa-solid fa-medal"></i>
          荣誉奖项
        </h2>
        
        <ul className="honor-list">
          {honors.map((honor, index) => (
            <li key={index} className="honor-item">
              <span>
                <i 
                  className="fa-solid fa-award"
                  style={{ color: honor.color, marginRight: '8px' }}
                ></i>
                {honor.title}
              </span>
              <span className="honor-date">{honor.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </Card>
  );
};

export default HonorSection;