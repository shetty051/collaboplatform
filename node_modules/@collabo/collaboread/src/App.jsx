import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ThemeToggle from './components/ThemeToggle';
import UsernamePrompt from './pages/SessionSetup/UsernamePrompt';
import Index from './pages/Home/Index';
import ReadView from './pages/Story/ReadView';

function App() {
  const [username, setUsername] = useState(() => {
    return sessionStorage.getItem('guestUsername') || '';
  });

  if (!username) {
    return <UsernamePrompt onJoined={(name) => setUsername(name)} />;
  }

  return (
    <Router>
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/story/:slug" element={<ReadView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
