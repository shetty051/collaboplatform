import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await login(email, password);
    if (res.success) {
      navigate('/onboarding'); // Redirect to onboarding or dashboard
    } else {
      setError(res.error || 'Failed to login');
    }
  };

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex items-center justify-center p-6 transition-colors duration-300">
      <div className="card max-w-md w-full bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl text-burgundy-900 dark:text-amber-glow mb-2">Welcome Back</h1>
          <p className="font-body text-gray-600 dark:text-cream-200/80">Sign in to continue your story.</p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm font-body">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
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
            />
          </div>
          <button type="submit" className="w-full btn-primary mt-2">
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-cream-200/70 font-body">
          New to CollaboWrite?{' '}
          <Link to="/register" className="text-burgundy-900 dark:text-amber-glow font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
