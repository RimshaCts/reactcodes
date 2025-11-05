import React, { useState } from 'react';
import DoctorSearchFilters from './DoctorSearchFilters';
import DoctorList from './DoctorList';
import './DoctorSearch.css';

function DoctorSearchPage() {
  const [filters, setFilters] = useState({ location: '', specialty: '' });
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!filters.location || !filters.specialty) {
      setError('Please select valid filter options.');
      setDoctors([]);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://localhost:7000/api/Doctors/search/location-specialty?locationName=${filters.location}&specialty=${filters.specialty}`
      );
      if (!response.ok) throw new Error('Unable to load doctors, please try again later.');
      const data = await response.json();
      if (data.length === 0) {
        setError('No doctors found for selected filters.');
      }
      setDoctors(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h2 className="form-title">Doctor Search</h2>
      <DoctorSearchFilters filters={filters} setFilters={setFilters} onSearch={handleSearch} />
      {loading && <p className="message">Loading doctors...</p>}
      {error && <p className="message" style={{ color: 'red' }}>{error}</p>}
      {/* Pass locationName to DoctorList */}
      <DoctorList doctors={doctors} locationName={filters.location} />
    </div>
  );
}

export default DoctorSearchPage;