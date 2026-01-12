import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateGig from './pages/CreateGig';
import GigDetails from './pages/GigDetails';
import { useAuth } from './context/AuthContext';
import { Navigate } from 'react-router-dom';
import { useSocket } from './context/SocketContext';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  const socket = useSocket();

  useEffect(() => {
    if (socket) {
      socket.on('notification', (data) => {
        toast.success(data.message, {
          duration: 5000,
          icon: '🎉',
        });
      });
    }
  }, [socket]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col text-gray-100">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/create-gig"
              element={
                <PrivateRoute>
                  <CreateGig />
                </PrivateRoute>
              }
            />
            <Route
              path="/gigs/:id"
              element={
                <PrivateRoute>
                  <GigDetails />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
        <footer className="bg-black/20 backdrop-blur-md border-t border-white/5 py-8 text-center text-gray-400 text-sm">
          © 2024 GigFlow. Built for Advanced Coding Internship.
        </footer>
      </div>
    </Router>
  );
}

export default App;
