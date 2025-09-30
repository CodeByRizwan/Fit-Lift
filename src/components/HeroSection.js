import React from 'react';
import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero-section" id="hero">
    
      <div className="hero-fullwidth-image">
        <img
          src="/banner.jpg"
          alt="Gym Banner"
        />
      </div>
      <div className="hero-description">
        Dedicated to give you best training experience with scientific approach with world Trainers. More than 12 years experienced trainer. All world class imported equipments. Fully air conditioned and hygienic.
      </div>
    </section>
  );
}

export default HeroSection;
