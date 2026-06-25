import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const genres = ['Thriller', 'Short Story', 'Mystery', 'Poetry', 'Sci-Fi', 'Romance'];

export default function Onboarding() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bio, setBio] = useState('');
  const [selectedGenres, setSelectedGenres] = useState([]);

  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a full implementation, we'd send bio and genres to the backend here.
    // For now, we simulate completion and go to dashboard.
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex items-center justify-center p-6 transition-colors duration-300">
      <div className="card max-w-lg w-full bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card">
        <div className="mb-8">
          <span className="eyebrow-label text-burgundy-900 dark:text-amber-glow">Step 2 of 2</span>
          <h1 className="font-display text-3xl text-gray-900 dark:text-cream-200 mt-2 mb-2">Complete Your Profile</h1>
          <p className="font-body text-gray-600 dark:text-cream-200/80">Tell us a bit about yourself and what you like to write.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-body font-semibold text-gray-700 dark:text-cream-200 mb-1">Display Name</label>
            <input
              type="text"
              value={user?.username || ''}
              readOnly
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-cream-200/20 bg-gray-100 dark:bg-obsidian-900/30 text-gray-500 dark:text-gray-400 focus:outline-none transition-all cursor-not-allowed"
            />
          </div>
          
          <div>
            <label className="block text-sm font-body font-semibold text-gray-700 dark:text-cream-200 mb-1">Author Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-cream-200/20 bg-gray-50 dark:bg-obsidian-900/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-burgundy-900 dark:focus:ring-amber-glow transition-all min-h-[100px]"
              placeholder="I'm a writer who loves exploring..."
            />
          </div>

          <div>
            <label className="block text-sm font-body font-semibold text-gray-700 dark:text-cream-200 mb-3">Favorite Genres</label>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => toggleGenre(genre)}
                  className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-colors ${
                    selectedGenres.includes(genre)
                      ? 'bg-burgundy-900 text-white dark:bg-amber-glow dark:text-obsidian-900'
                      : 'bg-cream-200 text-gray-700 hover:bg-gray-200 dark:bg-wine-900 dark:border dark:border-cream-200/20 dark:text-cream-200 dark:hover:bg-wine-900/80'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>
          
          <button type="submit" className="w-full btn-primary mt-4">
            Finish Setup
          </button>
        </form>
      </div>
    </div>
  );
}
