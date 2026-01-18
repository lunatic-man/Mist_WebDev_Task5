import React, { useState } from 'react';
import './App.css';

// 1. Added 'link' to the destructuring here so the component can use it
function GameCard({ title, image, info, link }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`game-card ${isFlipped ? 'flipped' : ''}`} 
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="card-inner">
        {/* Front Side */}
        <div className="card-front">
          <img src={image} alt={title} loading="lazy" />
        </div>

        {/* Back Side */}
        <div className="card-back">
          <h3>{title}</h3>
          <p>{info}</p>
          
          {/* 2. Fixed the 'onClick' typo (must be lowercase 'l') 
            3. e.stopPropagation() is crucial so clicking 'Explore' 
               doesn't flip the card back over while trying to open the link.
          */}
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()} 
          >
            <button className="card-btn">Explore</button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default GameCard;