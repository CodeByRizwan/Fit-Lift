import React from 'react';
import './GallerySection.css';

function GallerySection() {
  return (
    <section className="gallery-section">
      <h2>Gallery</h2>
      <div className="gallery-list">
        <img src={process.env.PUBLIC_URL + '/gallery1.jpg'} alt="Gym Equipment" />
        <img src={process.env.PUBLIC_URL + '/gallery2.jpg'} alt="Workout Area" />
        <img src={process.env.PUBLIC_URL + '/gallery3.jpg'} alt="Members" />
      </div>
    </section>
  );
}

export default GallerySection;
