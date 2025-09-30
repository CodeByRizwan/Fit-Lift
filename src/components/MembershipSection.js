import React from 'react';
import './MembershipSection.css';

const personalTrainerFees = [
  {
    type: 'Normal Personal Trainer',
    prices: [
      { classes: 12, price: 3600 },
      { classes: 20, price: 6000 },
    ],
  },
  {
    type: 'Premium Personal Trainer',
    prices: [
      { classes: 12, price: 4800 },
      { classes: 20, price: 8000 },
    ],
  },
  {
    type: 'Special Personal Trainer',
    prices: [
      { classes: 12, price: 6000 },
      { classes: 20, price: 10000 },
    ],
  },
  {
    type: 'Head Coach',
    prices: [
      { classes: 12, price: 10000 },
      { classes: 20, price: 16000 },
    ],
  },
];

function MembershipSection() {
  return (
    <section className="membership-section">
      <div className="personal-trainer-fees-box">
        <h2>Personal Trainer Fees</h2>
        <p className="personal-trainer-note">
          <strong>Note:</strong> These are personal trainer fees with classes,{' '}
          <span style={{ color: '#FFD700' }}>not gym subscription</span>.
        </p>
        <div className="personal-trainer-fees-list">
          {personalTrainerFees.map((trainer) => (
            <div className="trainer-fee-card" key={trainer.type}>
              <h3>{trainer.type}</h3>
              <div className="trainer-fee-table">
                {trainer.prices.map((item) => (
                  <div className="trainer-fee-row" key={item.classes}>
                    <span>{item.classes} classes</span>
                    <span>&#8377; {item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <h2>Membership & Pricing Plans</h2>
      <div className="plans-list">
        <div className="plan-card">
          <h3>Basic</h3>
          <p>Access to gym equipment</p>
          <p className="price">₹999/month</p>
        </div>
        <div className="plan-card">
          <h3>Standard</h3>
          <p>Includes group classes</p>
          <p className="price">₹1499/month</p>
        </div>
        <div className="plan-card">
          <h3>Premium</h3>
          <p>Personal trainer + all classes</p>
          <p className="price">₹2499/month</p>
        </div>
      </div>
    </section>
  );
}

export default MembershipSection;
