import React from 'react';
import './TrainersSection.css';

function TrainersSection() {
  return (
    <section className="trainers-section" id="trainers">
      <h2 className="trainers-heading">Meet Our Trainers</h2>
      
      <div className="trainers-list">
        <div className="trainer-card">
          <div className="trainer-photo" style={{backgroundImage: "url('https://randomuser.me/api/portraits/men/32.jpg')"}}></div>
          <h3>John Strong</h3>
          <p>Strength & Conditioning</p>
        </div>
        <div className="trainer-card">
          <div className="trainer-photo" style={{backgroundImage: "url('https://randomuser.me/api/portraits/women/44.jpg')"}}></div>
          <h3>Lisa Swift</h3>
          <p>Cardio & HIIT</p>
        </div>
        <div className="trainer-card">
          <div className="trainer-photo" style={{backgroundImage: "url('https://randomuser.me/api/portraits/men/65.jpg')"}}></div>
          <h3>Mike Power</h3>
          <p>Personal Training</p>
        </div>
      </div>
    </section>
  );
}

export default TrainersSection;
