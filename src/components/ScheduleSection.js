import React from 'react';
import './ScheduleSection.css';

function ScheduleSection() {
  return (
    <section className="schedule-section">
      <h2 className="schedule-heading">Schedule</h2>
      <div className="schedule-image-box">
        <img
          src="/schedule.jpg"
          alt="Class Schedule"
          className="schedule-image"
        />
      </div>
      <p>
        Download full schedule:
        <a
          href="/schedule.jpg"
          download
          target="_blank"
          rel="noopener noreferrer"
          className="schedule-download-link"
        >
          PDF
        </a>
      </p>
    </section>
  );
}

export default ScheduleSection;
