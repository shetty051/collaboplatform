import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ThemeToggle from './components/ThemeToggle';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import Onboarding from './pages/Auth/Onboarding';
import Write from './pages/Editor/Write';
import Statistics from './pages/Dashboard/Statistics';
import BrowseAuthors from './pages/Collaboration/BrowseAuthors';
import CollaborationInbox from './pages/Collaboration/CollaborationInbox';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="absolute top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<SignUp />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/write" element={
            <ProtectedRoute>
              <Write />
            </ProtectedRoute>
          } />
          <Route path="/stats" element={
            <ProtectedRoute>
              <Statistics />
            </ProtectedRoute>
          } />
          <Route path="/collaborate" element={
            <ProtectedRoute>
              <BrowseAuthors />
            </ProtectedRoute>
          } />
          <Route path="/inbox" element={
            <ProtectedRoute>
              <CollaborationInbox />
            </ProtectedRoute>
          } />
          
          {/* Default landing page placeholder */}
          <Route path="/" element={
            <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 text-burgundy-900 dark:text-cream-200 flex flex-col items-center justify-center p-6 transition-colors duration-300">
              <div className="card max-w-md w-full bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card text-center">
                <span className="eyebrow-label text-amber-glow">WORKSPACE READY</span>
                <h1 className="font-display text-4xl mb-4 text-burgundy-900 dark:text-amber-glow">CollaboWrite</h1>
                <p className="font-body text-gray-600 dark:text-cream-200/80 mb-6">
                  Write collaborative stories with live author synchronization.
                </p>
                <div className="flex gap-4 justify-center">
                  <button className="btn-primary" onClick={() => window.location.href='/login'}>Sign In</button>
                  <button className="btn-primary bg-gray-200 text-gray-800 dark:bg-wine-900/50 dark:text-cream-200" onClick={() => window.location.href='/register'}>Register</button>
                </div>
              </div>
            </div>
          } />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
