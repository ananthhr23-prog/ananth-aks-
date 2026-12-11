import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ClassDetails() {
  const { id } = useParams();
  const { classes } = useApp();
  const item = classes.find((c) => c.id === Number(id));

  if (!item) return <p>Class not found.</p>;

  return (
    <div className="row mt-3">
      <div className="col-md-5">
        <img src={item.image} className="img-fluid rounded shadow-sm" alt={item.title} />
      </div>
      <div className="col-md-7">
        <h2>{item.title}</h2>
        <p className="text-muted">
          {item.category} | {item.duration} | {item.level}
        </p>
        <p>{item.description}</p>
        <p>
          <strong>Instructor:</strong> {item.instructor}
        </p>
        <h4>Drop-in Price: ${item.price} / spot</h4>
        <Link to={`/book/${item.id}`} className="btn btn-success btn-lg mt-2 me-2">
          Proceed to Booking
        </Link>
        <Link to="/classes" className="btn btn-link mt-2">
          Back to Classes
        </Link>
      </div>
    </div>
  );
}
