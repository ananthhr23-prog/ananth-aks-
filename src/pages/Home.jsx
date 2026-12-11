import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Home() {
  const { classes } = useApp();
  const featured = classes.filter((c) => c.isFeatured);

  return (
    <>
      <div className="p-5 mb-4 bg-primary text-white rounded-3">
        <h1 className="display-5 fw-bold">Move Better, Feel Stronger</h1>
        <p className="lead">
          Reserve your mat or station for Yoga, HIIT, and Reformer Pilates classes.
        </p>
        <Link to="/classes" className="btn btn-light btn-lg">
          Browse All Classes
        </Link>
      </div>

      <h2 className="mb-3">Featured Workouts</h2>
      <div className="row">
        {featured.map((item) => (
          <div className="col-md-6 mb-4" key={item.id}>
            <div className="card h-100 shadow-sm">
              <img src={item.image} className="card-img-top" alt={item.title} />
              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="text-muted">
                  {item.category} • {item.duration} • Instructor: {item.instructor}
                </p>
                <p className="card-text">{item.description}</p>
                <Link to={`/classes/${item.id}`} className="btn btn-outline-primary me-2">
                  Details
                </Link>
                <Link to={`/book/${item.id}`} className="btn btn-success">
                  Book Spot (${item.price})
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
