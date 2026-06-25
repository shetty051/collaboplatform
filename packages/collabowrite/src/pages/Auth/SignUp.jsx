import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function SignUp() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await register(username, email, password);
    if (res.success) {
      navigate('/onboarding');
    } else {
      setError(res.error || 'Failed to create account');
    }
  };

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex items-center justify-center p-6 transition-colors duration-300">
      <div className="card max-w-md w-full bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl text-burgundy-900 dark:text-amber-glow mb-2">Join CollaboWrite</h1>
          <p className="font-body text-gray-600 dark:text-cream-200/80">Start your collaborative writing journey.</p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm font-body">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-body font-semibold text-gray-700 dark:text-cream-200 mb-1">Author Name</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-cream-200/20 bg-gray-50 dark:bg-obsidian-900/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-burgundy-900 dark:focus:ring-amber-glow transition-all"
              placeholder="Jane Austen"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-body font-semibold text-gray-700 dark:text-cream-200 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-cream-200/20 bg-gray-50 dark:bg-obsidian-900/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-burgundy-900 dark:focus:ring-amber-glow transition-all"
              placeholder="author@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-body font-semibold text-gray-700 dark:text-cream-200 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-cream-200/20 bg-gray-50 dark:bg-obsidian-900/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-burgundy-900 dark:focus:ring-amber-glow transition-all"
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>
          <button type="submit" className="w-full btn-primary mt-4">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-cream-200/70 font-body">
          Already have an account?{' '}
          <Link to="/login" className="text-burgundy-900 dark:text-amber-glow font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
