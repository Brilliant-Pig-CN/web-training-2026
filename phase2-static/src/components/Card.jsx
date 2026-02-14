import React from 'react';

const Card = ({ children, className = '', hover = true, delay = 0 }) => {
  return (
    <div 
      className={`card ${hover ? 'card-hover' : ''} ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

export default Card;