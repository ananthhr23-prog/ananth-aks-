import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Classes() {
  const { classes } = useApp();

  return (
    <>
      <h2 className="mb-3">All Studio Classes</h2>
      <div className="row">
        {classes.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card h-100">
              <img src={item.image} className="card-img-top" alt={item.title} />
              <div className="card-body">
                <h5>
                  {item.title} <span className="badge bg-secondary">{item.level}</span>
                </h5>
                <p className="text-muted">
                  {item.category} • {item.duration} • <strong>${item.price}</strong>
                </p>
                <p className="small">Coach: {item.instructor}</p>
                <Link to={`/classes/${item.id}`} className="btn btn-sm btn-outline-dark me-2">
                  View Details
                </Link>
                <Link to={`/book/${item.id}`} className="btn btn-sm btn-primary">
                  Select Spot
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
