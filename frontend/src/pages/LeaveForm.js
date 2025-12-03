import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function LeaveForm() {
  const [form, setForm] = useState({ userId: 1, startDate: '', endDate: '', reason: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/leaves/create', form);
      alert('Leave requested successfully');
      navigate('/');
    } catch (err) {
      console.error('Error creating leave', err);
      alert('Failed to request leave');
    }
  };

  return (
    <div className="container">
      <h2>Request Leave</h2>
      <form onSubmit={handleSubmit} className="leave-form">
        <div className="form-field">
          <label>Start Date:</label>
          <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
        </div>
        <div className="form-field">
          <label>End Date:</label>
          <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
        </div>
        <div className="form-field">
          <label>Reason:</label>
          <input type="text" name="reason" value={form.reason} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn">Submit</button>
      </form>
    </div>
  );
}
