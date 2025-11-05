import React from 'react';

function DoctorSearchFilters({ filters, setFilters, onSearch }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="filter-container">
      <div className="form-row">
        <label htmlFor="location">Location:</label>
        <input
          type="text"
          id="location"
          name="location"
          value={filters.location}
          onChange={handleChange}
          maxLength="100"
          placeholder="Enter city name"
        />
      </div>

      <div className="form-row">
        <label htmlFor="specialty">Specialty:</label>
        <select
          id="specialty"
          name="specialty"
          value={filters.specialty}
          onChange={handleChange}
        >
          <option value="">Select Specialty</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Dentist">Dentist</option>
          <option value="Orthopedics">Orthopedics</option>
          <option value="Pediatrics">Pediatrics</option>
        </select>
      </div>

      <div className="submit-row">
        <button type="button" onClick={onSearch}>Search</button>
      </div>
    </div>
  );
}

export default DoctorSearchFilters;