import React from 'react';

function SlotSelector({ slots, selectedSlot, setSelectedSlot, onAddDetails }) {
  if (!slots || slots.length === 0) {
    return <p className="message">No available slots found for selected date.</p>;
  }

  const handleSelect = (slot) => {
    setSelectedSlot(slot);
  };

  return (
    <div className="slot-selector">
      <h3 className="form-title">Select Available Slot</h3>
      <div className="slot-list">
        {slots.map((slot) => (
          <div
            key={slot.availabilityId}
            className={`slot-card ${selectedSlot?.availabilityId === slot.availabilityId ? 'selected' : ''}`}
            onClick={() => handleSelect(slot)}
          >
            {slot.startTime.slice(0, 5)} - {slot.endTime.slice(0, 5)}
          </div>
        ))}
      </div>

      {selectedSlot && (
        <div className="add-details-container">
          <button className="add-details-btn" onClick={onAddDetails}>
            Add Details
          </button>
        </div>
      )}
    </div>
  );
}

export default SlotSelector;