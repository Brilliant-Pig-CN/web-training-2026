import React from 'react';
import Card from './Card';

const AboutSection = ({ about }) => {
  return (
    <Card className="fade-in" delay={0.2}>
      <section id="about">
        <h2>
          <i className="fa-solid fa-address-card"></i>
          {about.title}
        </h2>
        
        {about.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>
    </Card>
  );
};

export default AboutSection;