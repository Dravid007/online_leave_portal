import React, { useEffect, useState } from "react";
import { getUserLeaves, updateLeaveStatus } from "../api/leaveApi";

const LeaveList = () => {
  const [leaves, setLeaves] = useState([]);
  const userId = 1; // Example, you can make this dynamic later

  const fetchLeaves = async () => {
    try {
      const response = await getUserLeaves(userId);
      setLeaves(response.data);
    } catch (error) {
      console.error("Error fetching leaves:", error);
    }
  };

  const handleApprove = async (id) => {
    try {
      await updateLeaveStatus(id, "APPROVED");
      fetchLeaves(); // refresh list
    } catch (error) {
      console.error("Error updating leave:", error);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  return (
    <div>
      <h2>Leave Requests</h2>
      <ul>
        {leaves.map((leave) => (
          <li key={leave.id}>
            {leave.reason} - {leave.status}{" "}
            {leave.status === "PENDING" && (
              <button onClick={() => handleApprove(leave.id)}>Approve</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeaveList;
