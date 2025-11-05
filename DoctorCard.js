import React from 'react';
import { useNavigate } from 'react-router-dom';

function DoctorCard({ doctor, locationName }) {
  const navigate = useNavigate();

  const handleBookClick = () => {
    // Pass doctorId and locationName to booking page
    navigate(`/book/${doctor.doctorId}`, {
      state: {
        doctorId: doctor.doctorId,
        locationName: locationName // coming from DoctorSearchPage filters
      }
    });
  };

  return (
    <div className="doctor-card">
      {/* Left: Doctor Image */}
      <div className="doctor-left">
        <img
          src={doctor.image || '/default-doctor.png'}
          alt={doctor.name}
          className="doctor-img"
        />
      </div>

      {/* Center: Doctor Details */}
      <div className="doctor-center">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-specialty">{doctor.specialization}</p>
        <p className="doctor-qualification">Qualification: {doctor.qualification}</p>
      </div>

      {/* Right: Book Button */}
      <div className="doctor-right">
        <button className="book-btn" onClick={handleBookClick}>
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export default DoctorCard;