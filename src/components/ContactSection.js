import React, { useState } from 'react';
import './ContactSection.css';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const validateEmail = (email) => {
  // Simple email regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const ContactSection = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setStatus('');
  };

  const validate = () => {
    let newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) newErrors.email = 'Email is required.';
    else if (!validateEmail(form.email)) newErrors.email = 'Invalid email.';
    if (!form.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!form.message.trim()) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Placeholder for service provider endpoint
  const formspreeEndpoint = "https://formspree.io/f/mkgqrzjv"; // Replace with your real endpoint

  return (
    <section className="contact-section">
      <h2 className="contact-heading">Contact Us</h2>
      <div className="contact-content">
        <form
          className="contact-form"
          action={formspreeEndpoint}
          method="POST"
          // onSubmit={handleSubmit} // Remove this if you want only provider validation
          noValidate
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            required
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            required
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            className={errors.subject ? 'error' : ''}
            required
          />
          {errors.subject && <span className="form-error">{errors.subject}</span>}
          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            className={errors.message ? 'error' : ''}
            rows={4}
            required
          />
          {errors.message && <span className="form-error">{errors.message}</span>}
          <button type="submit" className="contact-submit">Send Message</button>
        </form>
        <div className="contact-details-box">
          <h3>Contact Details</h3>
          <p>Email: <a href="mailto:fitlift@gmail.com">fitlift@gmail.com</a></p>
          <p>Phone: <a href="tel:+917002439401">+91 7002439401</a></p>
          <p>Address: 9th mile Hastinapur, Jorabat, Assam 781025</p>
          <div className="contact-socials">
            <a href="https://instagram.com/fitlift" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://facebook.com/fitlift" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
