import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';

export default function BrowseAuthors() {
  const { token, user } = useAuth();
  const [authors, setAuthors] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [selectedStory, setSelectedStory] = useState('');
  const [message, setMessage] = useState('');

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchAuthors();
    fetchMyStories();
  }, [token]);

  const fetchAuthors = async () => {
    try {
      const res = await fetch(`${API_URL}/authors`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setAuthors(data.data.filter(a => a._id !== user._id)); // Exclude self
      }
    } catch (err) {
      console.error('Failed to fetch authors', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyStories = async () => {
    try {
      const res = await fetch(`${API_URL}/stories`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        // Simple filter for stories authored by the logged-in user
        const myStories = data.data.filter(s => s.author && s.author._id === user._id);
        setStories(myStories);
      }
    } catch (err) {
      console.error('Failed to fetch stories', err);
    }
  };

  const handleSendInvite = async (e) => {
    e.preventDefault();
    if (!selectedStory) {
      alert('Please select a story first.');
      return;
    }
    try {
      const res = await fetch(`${API_URL}/collaboration/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          receiverId: selectedAuthor._id,
          storyId: selectedStory,
          message
        })
      });
      const data = await res.json();
      if (data.success) {
        alert('Invite sent!');
        setSelectedAuthor(null);
        setSelectedStory('');
        setMessage('');
      } else {
        alert(data.error || 'Failed to send invite');
      }
    } catch (err) {
      console.error('Error sending invite', err);
      alert('Error sending invite');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading authors...</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <h1 className="text-3xl font-display font-bold text-burgundy-900 dark:text-amber-glow">Browse Authors</h1>
      <p className="text-gray-600 dark:text-gray-300">Find co-authors for your next masterpiece.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {authors.map(author => (
          <div key={author._id} className="card p-6 shadow-card-md dark:shadow-dark-card rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col space-y-4">
            <div>
              <h2 className="text-xl font-semibold dark:text-white">{author.displayName || author.username}</h2>
              <p className="text-sm text-gray-500">@{author.username}</p>
            </div>
            
            {author.bio && (
              <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">{author.bio}</p>
            )}

            <div className="flex flex-wrap gap-2 mt-2">
              {author.genres && author.genres.map(g => (
                <span key={g} className="px-2 py-1 text-xs rounded-full bg-burgundy-100 text-burgundy-900 dark:bg-burgundy-900 dark:text-burgundy-100">
                  {g}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-4">
              <button 
                onClick={() => setSelectedAuthor(author)}
                className="w-full py-2 bg-burgundy-900 text-white rounded hover:bg-burgundy-800 dark:bg-amber-glow dark:text-gray-900 font-medium transition-colors"
              >
                Invite to Collaborate
              </button>
            </div>
          </div>
        ))}
        
        {authors.length === 0 && (
          <p className="text-gray-500">No other authors found.</p>
        )}
      </div>

      {selectedAuthor && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 p-4">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-2xl max-w-md w-full border border-gray-100 dark:border-gray-800 relative">
            <button 
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
              onClick={() => setSelectedAuthor(null)}
            >
              ✕
            </button>
            <h3 className="text-xl font-bold mb-4 dark:text-white">Invite {selectedAuthor.displayName || selectedAuthor.username}</h3>
            
            <form onSubmit={handleSendInvite} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 dark:text-gray-200">Select Story</label>
                <select 
                  required
                  value={selectedStory}
                  onChange={(e) => setSelectedStory(e.target.value)}
                  className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                >
                  <option value="">-- Choose a story --</option>
                  {stories.map(s => (
                    <option key={s._id} value={s._id}>{s.title}</option>
                  ))}
                </select>
                {stories.length === 0 && (
                  <p className="text-xs text-red-500 mt-1">You must create a story first to invite a collaborator.</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1 dark:text-gray-200">Message (Optional)</label>
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white h-24"
                  placeholder="Hey, I'd love for you to co-write this with me!"
                />
              </div>

              <button 
                type="submit"
                disabled={stories.length === 0}
                className="w-full py-2 bg-burgundy-900 text-white rounded hover:bg-burgundy-800 dark:bg-amber-glow dark:text-gray-900 font-medium disabled:opacity-50"
              >
                Send Invitation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
