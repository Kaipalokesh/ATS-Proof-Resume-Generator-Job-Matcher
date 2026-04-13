import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ResumeProvider } from './context/ResumeContext';
import BuilderPage  from './pages/BuilderPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage    from './pages/LoginPage';
import PricingPage  from './pages/PricingPage';
import LandingPage  from './pages/LandingPage';

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"        element={<LandingPage />} />
          <Route path="/login"   element={<LoginPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }/>
          <Route path="/builder/:id?" element={
            <PrivateRoute>
              <ResumeProvider>
                <BuilderPage />
              </ResumeProvider>
            </PrivateRoute>
          }/>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
