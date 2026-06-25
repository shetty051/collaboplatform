import React, { useEffect, useState } from 'react';
import { 
  ResponsiveContainer, BarChart, Bar, LineChart, Line, 
  XAxis, YAxis, Tooltip, CartesianGrid 
} from 'recharts';
import useAuth from '../../hooks/useAuth';

export default function Statistics() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDark, setIsDark] = useState(true);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    // Detect theme class
    const root = window.document.documentElement;
    setIsDark(root.classList.contains('dark'));
    
    // Setup MutationObserver to watch theme changes
    const observer = new MutationObserver(() => {
      setIsDark(root.classList.contains('dark'));
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });

    fetchStats();

    return () => observer.disconnect();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_URL}/analytics/dashboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setStats(data.data);
      } else {
        setError(data.error || 'Failed to fetch analytics');
      }
    } catch (err) {
      setError('Connection to backend failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex items-center justify-center text-burgundy-900 dark:text-amber-glow font-body">
        Loading analytics...
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex flex-col items-center justify-center p-6 text-burgundy-900 dark:text-amber-glow font-body">
        <h2 className="font-display text-3xl mb-4">Error loading stats</h2>
        <p className="font-body mb-6">{error || 'Data is unavailable'}</p>
        <button onClick={fetchStats} className="btn-primary">Try Again</button>
      </div>
    );
  }

  // Visual constants based on mode
  const accentColor = isDark ? '#FFAE19' : '#4A0E17';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
  const textColor = isDark ? '#F5EFEB' : '#0F0F11';
  const tooltipBg = isDark ? '#3D0C11' : '#F5EFEB';

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 transition-colors duration-300 pt-20 px-4 md:px-8 pb-12 font-body text-gray-900 dark:text-cream-200">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header className="mb-12">
          <span className="eyebrow-label text-burgundy-900 dark:text-amber-glow">Engagement Metrics</span>
          <h1 className="font-display text-4xl mt-2">Author Dashboard</h1>
          <p className="text-gray-600 dark:text-cream-200/80 mt-1">
            Track views, engagement trends, and reviews across all your published manuscripts.
          </p>
        </header>

        {/* Scorecard Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card p-6 flex flex-col justify-between">
            <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-cream-200/50 font-bold">Total Story Views</span>
            <span className="text-5xl font-display text-burgundy-900 dark:text-amber-glow mt-4">{stats.totalViews}</span>
          </div>

          <div className="card bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card p-6 flex flex-col justify-between">
            <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-cream-200/50 font-bold">Average Star Score</span>
            <span className="text-5xl font-display text-burgundy-900 dark:text-amber-glow mt-4">{stats.averageStarScore.toFixed(2)}</span>
          </div>

          <div className="card bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card p-6 flex flex-col justify-between">
            <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-cream-200/50 font-bold">Total Reviews Submitted</span>
            <span className="text-5xl font-display text-burgundy-900 dark:text-amber-glow mt-4">{stats.totalRatings}</span>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* View Distributions Bar Chart */}
          <div className="card bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card p-6 space-y-4">
            <h3 className="font-display text-xl">View Distribution</h3>
            <p className="text-sm text-gray-500 dark:text-cream-200/60">Compare view counts between your individual stories.</p>
            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.storyTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="title" stroke={textColor} fontSize={12} tickLine={false} />
                  <YAxis stroke={textColor} fontSize={12} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: tooltipBg, border: 'none', borderRadius: '8px', color: textColor }}
                    labelClassName="font-bold"
                  />
                  <Bar dataKey="views" fill={accentColor} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Rating Scores Line Chart */}
          <div className="card bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card p-6 space-y-4">
            <h3 className="font-display text-xl">Rating Trends</h3>
            <p className="text-sm text-gray-500 dark:text-cream-200/60">Analyze average rating levels per manuscript.</p>
            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.storyTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="title" stroke={textColor} fontSize={12} tickLine={false} />
                  <YAxis stroke={textColor} fontSize={12} tickLine={false} domain={[0, 5]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: tooltipBg, border: 'none', borderRadius: '8px', color: textColor }}
                    labelClassName="font-bold"
                  />
                  <Line type="monotone" dataKey="averageRating" stroke={accentColor} strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
