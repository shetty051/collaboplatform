import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import StarRating from '../../components/StarRating';

export default function ReadView() {
  const { slug } = useParams();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchStory();
  }, [slug]);

  const fetchStory = async () => {
    try {
      const res = await fetch(`${API_URL}/stories/${slug}`);
      const data = await res.json();
      if (data.success) {
        setStory(data.data);
      } else {
        setError(data.error || 'Failed to fetch story');
      }
    } catch (err) {
      setError('Connection to backend failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRatingUpdate = (newAverage) => {
    setStory((prev) => ({
      ...prev,
      averageRating: newAverage
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex items-center justify-center text-burgundy-900 dark:text-amber-glow">
        Loading story...
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 flex flex-col items-center justify-center p-6 text-burgundy-900 dark:text-amber-glow">
        <h2 className="font-display text-3xl mb-4">Error loading story</h2>
        <p className="font-body mb-6">{error || 'Story not found'}</p>
        <Link to="/" className="btn-primary">Back to Feed</Link>
      </div>
    );
  }

  // Parse out genre and description content
  const isGenreFormatted = story.description?.startsWith('Genre:');
  const genre = isGenreFormatted ? story.description.split('\n')[0].replace('Genre: ', '') : 'Fiction';
  const bodyText = isGenreFormatted ? story.description.split('\n\n').slice(1).join('\n\n') : story.description;

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 transition-colors duration-300 pt-20 px-4 md:px-8 pb-12">
      <div className="max-w-3xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center text-sm font-body font-bold text-burgundy-900 dark:text-amber-glow mb-8 hover:underline"
        >
          &larr; Back to Library Feed
        </Link>

        <article className="card bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card p-8 md:p-12 space-y-6">
          <header className="border-b border-gray-100 dark:border-cream-200/10 pb-6">
            <span className="eyebrow-label text-burgundy-900 dark:text-amber-glow">{genre}</span>
            <h1 className="font-display text-4xl md:text-5xl text-gray-900 dark:text-cream-200 mt-2 mb-4">
              {story.title}
            </h1>
            <div className="flex justify-between items-center text-sm font-body text-gray-500 dark:text-cream-200/70">
              <span>By <strong className="text-gray-700 dark:text-cream-200">{story.author?.username || 'Anonymous'}</strong></span>
              <span>Published: {new Date(story.createdAt).toLocaleDateString()}</span>
            </div>
          </header>

          {/* Story Body Paragraphs */}
          <div className="font-body text-lg text-gray-800 dark:text-cream-200/90 leading-relaxed space-y-6 prose dark:prose-invert">
            {bodyText ? (
              // Simple rendering of newlines to paragraphs
              bodyText.split('\n\n').map((para, idx) => (
                // Use innerHTML in case there is some HTML from the rich text editor
                <p key={idx} dangerouslySetInnerHTML={{ __html: para }} />
              ))
            ) : (
              <p className="italic text-gray-400">This draft has no description or content yet.</p>
            )}
          </div>

          {/* Star Rating Section */}
          <StarRating 
            slug={story.slug} 
            currentAverage={story.averageRating} 
            onRated={handleRatingUpdate} 
          />
        </article>
      </div>
    </div>
  );
}
