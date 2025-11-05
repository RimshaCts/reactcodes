import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import axios from 'axios';
import SlotSelector from './SlotSelector';
import PatientDetailsForm from './PatientDetailsForm';
import ConfirmationMessage from './ConfirmationMessage';
import './BookAppointment.css';

function BookAppointmentPage() {
  const { doctorId } = useParams();
  const { state } = useLocation(); // contains doctorId and locationName
  const { locationName } = state;

  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  // Fetch all availability slots
  useEffect(() => {
    axios
      .get('https://localhost:7000/api/Availability/with-names')
      .then((response) => setSlots(response.data))
      .catch(() => setMessage('Unable to load slots, please try again.'));
  }, []);

  // Filter slots based on selected date, doctorId, and locationName
  const filteredSlots = slots.filter(slot => {
  const slotDate = slot.date.split('T')[0]; // "YYYY-MM-DD"
  return (
    slot.status.toLowerCase() === 'available' &&
    slot.doctorId === parseInt(doctorId) &&
    slot.locationName.trim().toLowerCase() === locationName.trim().toLowerCase() &&
    selectedDate && slotDate === selectedDate
  );
});

  const handleAddDetails = () => {
    setShowDetailsForm(true);
  };

  const handleBooking = async (patientDetails) => {
    if (!selectedSlot) {
      setMessage('Selected slot not available, please choose another time.');
      return;
    }

    const payload = {
      doctorId: parseInt(doctorId),
      locationId: selectedSlot.locationId,
      availabilityId: selectedSlot.availabilityId,
      patientId: patientDetails.patientId,
      appointmentDate: selectedSlot.date,
      appointmentTime: selectedSlot.startTime,
      status: 'Booked',
      concern: patientDetails.concern
    };

    setLoading(true);
    try {
      await axios.post('https://localhost:7000/api/Appointment/book', payload);
      setMessage('✅ Appointment booked successfully.');
    } catch {
      setMessage('❌ Unable to book appointment, please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h2 className="form-title">Continue booking your appointment</h2>

      {/* Date Picker */}
      <div className="date-picker">
        <label>Select Date: </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      <SlotSelector
        slots={filteredSlots}
        selectedSlot={selectedSlot}
        setSelectedSlot={setSelectedSlot}
        onAddDetails={handleAddDetails}
      />

      {showDetailsForm && (
        <PatientDetailsForm onSubmit={handleBooking} loading={loading} />
      )}

      <ConfirmationMessage message={message} />
    </div>
  );
}

export default BookAppointmentPage;