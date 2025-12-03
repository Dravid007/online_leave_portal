import React, { useEffect, useState } from 'react';
import api from '../api';

export default function LeaveList() {
  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = async () => {
    try {
      const resp = await api.get('/leaves/user/1');
      setLeaves(resp.data);
    } catch (err) {
      console.error('Failed to fetch leaves', err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  return (
    <div className="container">
      <h2>My Leave Requests</h2>
      <table className="leave-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Start Date</th><th>End Date</th>
            <th>Reason</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(l => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.startDate || '-'}</td>
              <td>{l.endDate || '-'}</td>
              <td>{l.reason}</td>
              <td>{l.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
