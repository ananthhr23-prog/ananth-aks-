import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialClasses } from '../data/classesData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [classes] = useState(initialClasses);

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('fitpass_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('fitpass_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('fitpass_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('fitpass_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('fitpass_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('fitpass_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('fitpass_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const register = (name, email, password) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'Email is already registered.' };
    }
    const newUser = { id: Date.now(), name, email, password };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    return { ok: true };
  };

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, message: 'Invalid email or password.' };
    }
    setCurrentUser({ id: found.id, name: found.name, email: found.email });
    return { ok: true };
  };

  const logout = () => setCurrentUser(null);

  const addBooking = ({ classId, date, timeSlot, spots, totalAmount }) => {
    if (!currentUser) return;
    const fitnessClass = classes.find((c) => c.id === Number(classId));
    const newBooking = {
      id: Date.now(),
      userId: currentUser.id,
      classId: Number(classId),
      classTitle: fitnessClass?.title || 'Class',
      instructor: fitnessClass?.instructor || '',
      date,
      timeSlot,
      spots,
      totalAmount,
      bookedOn: new Date().toLocaleString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        classes,
        currentUser,
        bookings,
        register,
        login,
        logout,
        addBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
