import { useEffect, useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { io } from 'socket.io-client';

import AuthContext from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import GigDetails from './pages/GigDetails';

const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000');

function App() {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      socket.emit('join_room', user._id);

      const handleHireNotification = (data) => {
        toast.info(data.message, {
          autoClose: 8000,
          position: "top-center"
        });
      };

      socket.on('hire_notification', handleHireNotification);

      return () => {
        socket.off('hire_notification', handleHireNotification);
      };
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/gigs/:id" element={user ? <GigDetails /> : <Navigate to="/login" />} />
        </Routes>
      </div>
      <ToastContainer />
    </div>
  );
}

export default App;
