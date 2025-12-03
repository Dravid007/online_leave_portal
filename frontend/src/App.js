import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LeaveList from './pages/LeaveList';
import LeaveForm from './pages/LeaveForm';
import './styles.css';

// import Login from './pages/Login'; // if needed

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LeaveList />} />
        <Route path="/apply" element={<LeaveForm />} />
        {/* <Route path="/login" element={<Login />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
