import axios from "./axios";

// Get all leaves for a user
export const getUserLeaves = (userId) => {
  return axios.get(`/leaves/user/${userId}`);
};

// Create a new leave
export const createLeave = (leaveData) => {
  return axios.post("/leaves/create", leaveData);
};

// Update leave status
export const updateLeaveStatus = (leaveId, status) => {
  return axios.patch(`/leaves/update/${leaveId}`, null, { params: { status } });
};
