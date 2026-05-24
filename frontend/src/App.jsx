import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './utils/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';
import {
  LoginPage,
  RegisterPage,
  DashboardPage,
  FIRPage,
  CriminalsPage,
  MostWantedPage,
  SettingsPage,
} from './pages';
import './styles.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <DashboardPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/firs"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <FIRPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/criminals"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <CriminalsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/most-wanted"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <MostWantedPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <DashboardPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <SettingsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Redirect root to dashboard or login */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Catch all - redirect to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

