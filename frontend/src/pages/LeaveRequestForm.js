import React, { useState } from 'react';
import axios from 'axios';

function LeaveRequestForm() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const leaveData = {
      userId: 1, // testing userId
      startDate,
      endDate,
      reason
    };

    axios.post('http://localhost:8080/api/leaves/create', leaveData)
      .then(response => {
        alert('Leave request submitted!');
        setStartDate('');
        setEndDate('');
        setReason('');
      })
      .catch(error => {
        console.error('Error submitting leave:', error);
      });
  };

  return (
    <div>
      <h2>Submit Leave Request</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Start Date:</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
        </div>
        <div>
          <label>End Date:</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
        </div>
        <div>
          <label>Reason:</label>
          <input type="text" value={reason} onChange={(e) => setReason(e.target.value)} required />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default LeaveRequestForm;
