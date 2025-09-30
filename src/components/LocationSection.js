import React from 'react';
import './LocationSection.css';

function LocationSection() {
  return (
    <section className="location-section">
      <h2>Contact & Location</h2>
      <div className="location-details">
        <p>Phone: <a href="tel:+911234567890">+91 12345 67890</a></p>
        <p>WhatsApp: <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer">Chat Now</a></p>
        <p>Address: 9th mile Hastinapur, Jorabat, Assam 781025</p>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57318.78329437413!2d91.74815300568947!3d26.117716344984643!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375af52b97f31d83%3A0x3bbbf5b067cb33da!2sFIT%20AND%20LIFT!5e0!3m2!1sen!2sus!4v1758645667002!5m2!1sen!2sus"
          width="100%"
          height="320"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}

export default LocationSection;
