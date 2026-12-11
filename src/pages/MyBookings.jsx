import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function MyBookings() {
  const { bookings, currentUser } = useApp();
  const userBookings = bookings.filter((b) => b.userId === currentUser?.id);

  return (
    <>
      <h2>My Class Bookings</h2>
      {userBookings.length === 0 ? (
        <p className="text-muted mt-3">
          No classes booked yet. <Link to="/classes">Explore classes</Link>.
        </p>
      ) : (
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>Class</th>
              <th>Coach</th>
              <th>Date & Time</th>
              <th>Spots</th>
              <th>Total Paid</th>
              <th>Booked On</th>
            </tr>
          </thead>
          <tbody>
            {userBookings.map((b) => (
              <tr key={b.id}>
                <td>{b.classTitle}</td>
                <td>{b.instructor}</td>
                <td>
                  {b.date} at {b.timeSlot}
                </td>
                <td>{b.spots.join(', ')}</td>
                <td>${b.totalAmount.toFixed(2)}</td>
                <td>{b.bookedOn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
