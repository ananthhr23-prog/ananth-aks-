import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function BookClass() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { classes, bookings, addBooking } = useApp();
  const item = classes.find((c) => c.id === Number(id));

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const [date, setDate] = useState(tomorrow);
  const [timeSlot, setTimeSlot] = useState('09:00 AM');
  const [selectedSpots, setSelectedSpots] = useState([]);
  const [error, setError] = useState('');

  if (!item) return <p>Class not found.</p>;

  // Find already booked spots for this class + date + timeSlot
  const occupiedSpots = new Set();
  bookings
    .filter((b) => b.classId === item.id && b.date === date && b.timeSlot === timeSlot)
    .forEach((b) => b.spots.forEach((s) => occupiedSpots.add(s)));

  const spotsList = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10'];

  const toggleSpot = (spot) => {
    setSelectedSpots((prev) =>
      prev.includes(spot) ? prev.filter((s) => s !== spot) : [...prev, spot]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedSpots.length === 0) {
      setError('Please select at least one mat/station spot.');
      return;
    }
    addBooking({
      classId: item.id,
      date,
      timeSlot,
      spots: selectedSpots,
      totalAmount: selectedSpots.length * item.price,
    });
    navigate('/my-bookings');
  };

  return (
    <>
      <h2>Book Session: {item.title}</h2>
      <p>
        Coach: <strong>{item.instructor}</strong> • Price per spot: <strong>${item.price}</strong>
      </p>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">Select Date</label>
            <input
              type="date"
              className="form-control"
              value={date}
              min={tomorrow}
              onChange={(e) => {
                setDate(e.target.value);
                setSelectedSpots([]);
              }}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Session Time</label>
            <select
              className="form-select"
              value={timeSlot}
              onChange={(e) => {
                setTimeSlot(e.target.value);
                setSelectedSpots([]);
              }}
            >
              <option>07:30 AM</option>
              <option>09:00 AM</option>
              <option>05:30 PM</option>
              <option>07:00 PM</option>
            </select>
          </div>
        </div>

        <div className="p-3 bg-light border rounded text-center mb-3" style={{ maxWidth: '480px' }}>
          <div className="bg-dark text-white py-1 mb-3 rounded">INSTRUCTOR PODIUM</div>
          <div className="d-flex flex-wrap justify-content-center">
            {spotsList.map((spot) => {
              const isTaken = occupiedSpots.has(spot);
              const isSelected = selectedSpots.includes(spot);
              return (
                <button
                  type="button"
                  key={spot}
                  disabled={isTaken}
                  onClick={() => toggleSpot(spot)}
                  className={`btn btn-sm m-1 ${
                    isTaken
                      ? 'btn-secondary disabled'
                      : isSelected
                      ? 'btn-success'
                      : 'btn-outline-success'
                  }`}
                >
                  Mat {spot}
                </button>
              );
            })}
          </div>
          <small className="text-muted d-block mt-2">
            Green = Available | Grey = Reserved
          </small>
        </div>

        <p>
          Selected Spots: <strong>{selectedSpots.length ? selectedSpots.join(', ') : 'None'}</strong>{' '}
          | Total: <strong>${(selectedSpots.length * item.price).toFixed(2)}</strong>
        </p>
        <button type="submit" className="btn btn-primary">
          Confirm Booking
        </button>
      </form>
    </>
  );
}
