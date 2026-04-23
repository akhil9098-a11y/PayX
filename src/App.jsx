import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Dashboard from './components/Dashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? children : <Navigate to="/signin" />;
};

const LandingPage = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <Features />
    </main>
    
    <footer style={{
      padding: '4rem 0',
      textAlign: 'center',
      borderTop: '1px solid var(--glass-border)',
      marginTop: '4rem',
      color: 'var(--text-muted)'
    }}>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} PayX. All rights reserved.</p>
      </div>
    </footer>
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
