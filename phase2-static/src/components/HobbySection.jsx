import React from 'react';
import Card from './Card';

const HobbySection = ({ hobbies }) => {
  return (
    <Card className="fade-in" delay={0.7}>
      <section id="hobbies">
        <h2>
          <i className="fa-solid fa-icons"></i>
          兴趣爱好
        </h2>
        
        <div className="hobby-list">
          {hobbies.map((hobby, index) => (
            <div key={index} className="hobby-item">
              <i className={`fa-solid ${hobby.icon}`}></i>
              {hobby.name}
            </div>
          ))}
        </div>
      </section>
    </Card>
  );
};

export default HobbySection;