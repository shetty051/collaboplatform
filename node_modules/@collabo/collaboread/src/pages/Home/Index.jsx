import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Index() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const res = await fetch(`${API_URL}/stories`);
      const data = await res.json();
      if (data.success) {
        setStories(data.data);
      } else {
        setError(data.error || 'Failed to fetch stories');
      }
    } catch (err) {
      setError('Connection to backend failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex items-center justify-center text-burgundy-900 dark:text-amber-glow">
        Loading stories...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 transition-colors duration-300 pt-20 px-4 md:px-8 pb-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <span className="eyebrow-label text-burgundy-900 dark:text-amber-glow">Curated Library</span>
          <h1 className="font-display text-5xl text-gray-900 dark:text-cream-200 mt-2">CollaboRead Feed</h1>
          <p className="font-body text-gray-600 dark:text-cream-200/80 mt-2 max-w-xl">
            Explore collaborative stories created by authors around the globe. Read, critique, and rate.
          </p>
        </header>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-8 font-body">
            {error}
          </div>
        )}

        {stories.length === 0 ? (
          <div className="card text-center p-12 bg-white dark:bg-wine-900 border-none shadow-card-md">
            <p className="font-body text-gray-600 dark:text-cream-200/80">No stories have been published yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story) => (
              <div 
                key={story._id} 
                className="card flex flex-col justify-between bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-body font-semibold bg-cream-200 dark:bg-obsidian-900/50 text-burgundy-900 dark:text-amber-glow">
                      {/* Simple parse out of genre if appended to description */}
                      {story.description?.startsWith('Genre:') ? story.description.split('\n')[0].replace('Genre: ', '') : 'Fiction'}
                    </span>
                    <div className="flex items-center gap-1 text-amber-glow font-body font-semibold text-sm">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                      {story.averageRating || '0.0'}
                    </div>
                  </div>
                  <h2 className="font-display text-2xl text-gray-900 dark:text-cream-200 mb-2 line-clamp-1">{story.title}</h2>
                  <p className="font-body text-sm text-gray-600 dark:text-cream-200/70 mb-6 line-clamp-3">
                    {story.description?.startsWith('Genre:') ? story.description.split('\n\n').slice(1).join('\n\n') : story.description}
                  </p>
                </div>
                <div className="flex justify-between items-center border-t border-gray-100 dark:border-cream-200/10 pt-4">
                  <span className="text-xs font-body text-gray-500 dark:text-cream-200/50">
                    By {story.author?.username || 'Anonymous'}
                  </span>
                  <Link 
                    to={`/story/${story.slug}`} 
                    className="text-sm font-body font-bold text-burgundy-900 dark:text-amber-glow hover:underline"
                  >
                    Read Story &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
