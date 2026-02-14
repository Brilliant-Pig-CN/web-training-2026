import React from 'react';
import Card from './Card';

const EducationSection = ({ education }) => {
  return (
    <Card className="fade-in" delay={0.4}>
      <section id="education">
        <h2>
          <i className="fa-solid fa-graduation-cap"></i>
          教育经历
        </h2>
        
        {education.map((edu, index) => (
          <div key={index} className="timeline-item">
            <div className="item-header">
              <span className="item-title">{edu.school}</span>
              <span className="item-meta">
                <i className="fa-regular fa-calendar"></i> {edu.period}
              </span>
            </div>
            <span className="item-subtitle">{edu.major}</span>
            <p>{edu.courses}</p>
          </div>
        ))}
      </section>
    </Card>
  );
};

export default EducationSection;