import React from 'react';

const Features = () => {
  return (
    <section className="features">
      <div className="feature-card">
        <div className="feature-icon">👑</div>
        <h3>Royal Heritage</h3>
        <p>Inspired by centuries-old recipes from royal Indian households, each blend tells a story of tradition and craftsmanship.</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon">🌿</div>
        <h3>Premium Ingredients</h3>
        <p>Handpicked tea leaves, aromatic spices, and natural ingredients blended to perfection for an authentic chai experience.</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon">✨</div>
        <h3>Elegant Experience</h3>
        <p>From packaging to preparation, every detail is designed to bring royal elegance to your daily tea ritual.</p>
      </div>
    </section>
  );
};

export default Features;