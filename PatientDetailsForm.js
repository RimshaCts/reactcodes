import React, { useState } from 'react';

function PatientDetailsForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    patientId: '',
    name: '',
    gender: '',
    phone: '',
    address: '',
    concern: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (formData.name.length < 3 || formData.name.length > 100) return 'Name must be 3-100 characters.';
    if (!/^\d{10}$/.test(formData.phone)) return 'Phone number must be exactly 10 digits.';
    if (formData.address.length > 255) return 'Address too long.';
    if (formData.concern.length > 25) return 'Concern too long.';
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      alert(error);
      return;
    }
    onSubmit(formData);
  };

  return (
    <form className="availability-form" onSubmit={handleSubmit}>
      <h3 className="form-title">Enter Patient Details</h3>

      <div className="form-row">
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
      </div>

      <div className="form-row">
        <label>Gender:</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-row">
        <label>Phone:</label>
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
      </div>

      <div className="form-row">
        <label>Address:</label>
        <input type="text" name="address" value={formData.address} onChange={handleChange} />
      </div>

      <div className="form-row">
        <label>Main Concern:</label>
        <input type="text" name="concern" value={formData.concern} onChange={handleChange} />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Booking...' : 'Book Appointment'}
      </button>
    </form>
  );
}

export default PatientDetailsForm;