import React, { useState } from 'react';

export default function UsernamePrompt({ onJoined }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      sessionStorage.setItem('guestUsername', username.trim());
      onJoined(username.trim());
    }
  };

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex items-center justify-center p-6 transition-colors duration-300">
      <div className="card max-w-md w-full bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card p-8">
        <div className="text-center mb-8">
          <span className="eyebrow-label text-burgundy-900 dark:text-amber-glow">Welcome Reader</span>
          <h1 className="font-display text-4xl text-gray-900 dark:text-cream-200 mt-2 mb-2">Join Session</h1>
          <p className="font-body text-gray-600 dark:text-cream-200/80">Choose a display name to begin reading and reviewing stories.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-body font-semibold text-gray-700 dark:text-cream-200 mb-1">Reader Display Name</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-cream-200/20 bg-gray-50 dark:bg-obsidian-900/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-burgundy-900 dark:focus:ring-amber-glow transition-all"
              placeholder="e.g. Bookworm42"
              required
            />
          </div>
          <button type="submit" className="w-full btn-primary mt-2">
            Enter Portal
          </button>
        </form>
      </div>
    </div>
  );
}
