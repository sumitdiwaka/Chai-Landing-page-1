import React, { useState } from 'react';

const Hero = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="hero">
      <div className="bg-pattern"></div>
      
      <div className="launch-badge">
        🚀 LAUNCHING SOON
      </div>
      
      <h1>Brew the Royal Tradition</h1>
      
      <div className="tagline">Premium Instant Chai Tea Premix</div>
      
      <p className="description">
        Experience the authentic taste of royal Indian chai, carefully crafted from generations-old recipes. 
        Our premium instant chai premix brings the warmth and richness of traditional Indian tea ceremonies 
        directly to your cup, anywhere in the world.
      </p>
      
      <div className="email-signup">
        <h3>Be the First to Experience Royalty</h3>
        <p style={{ color: 'rgba(245, 245, 220, 0.8)', marginBottom: '1.5rem' }}>
          Join our exclusive waiting list for launch updates and special offers
        </p>
        
        <form onSubmit={handleSubmit} className="signup-form">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="email-input"
            required
          />
          <button type="submit" className="submit-btn">
            GET UPDATES
          </button>
        </form>
        
        {submitted && (
          <div className="thank-you show">
            Thank you! We'll notify you when we launch. 🍃
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;