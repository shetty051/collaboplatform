import React, { useState } from 'react';

export default function StarRating({ slug, currentAverage, onRated }) {
  const [hoverRating, setHoverRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [voted, setVoted] = useState(false);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  const handleRate = async (val) => {
    setLoading(true);
    setError(null);
    try {
      const guestName = sessionStorage.getItem('guestUsername') || 'Anonymous Guest';
      const res = await fetch(`${API_URL}/stories/${slug}/rate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ rating: val, guestName })
      });

      const data = await res.json();
      if (data.success) {
        setVoted(true);
        if (onRated) onRated(data.data.averageRating);
      } else {
        throw new Error(data.error || 'Failed to submit rating');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-obsidian-900/40 rounded-card border border-gray-100 dark:border-cream-200/5 mt-8">
      <h3 className="font-display text-xl text-gray-900 dark:text-cream-200 mb-2">Rate This Story</h3>
      
      {voted ? (
        <p className="text-green-600 dark:text-amber-glow font-body font-semibold text-sm">Thank you for rating!</p>
      ) : (
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              disabled={loading}
              onClick={() => handleRate(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="text-gray-300 dark:text-gray-600 hover:scale-110 active:scale-95 transition-all focus:outline-none"
            >
              <svg 
                className={`w-8 h-8 fill-current transition-colors duration-150 ${
                  (hoverRating || Math.round(currentAverage)) >= star 
                    ? 'text-amber-glow' 
                    : ''
                }`} 
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            </button>
          ))}
        </div>
      )}

      {error && <p className="text-red-500 text-xs font-body mt-2">{error}</p>}
      <span className="text-xs text-gray-500 dark:text-cream-200/50 font-body mt-2">
        Current Average: {currentAverage?.toFixed(2) || '0.00'} / 5
      </span>
    </div>
  );
}
