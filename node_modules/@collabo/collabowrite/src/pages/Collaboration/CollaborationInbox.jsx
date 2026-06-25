import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';

export default function CollaborationInbox() {
  const { token } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchRequests();
  }, [token]);

  const fetchRequests = async () => {
    try {
      const res = await fetch(`${API_URL}/collaboration/requests/inbox`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setRequests(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch inbox', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, action) => {
    try {
      const res = await fetch(`${API_URL}/collaboration/requests/${id}/${action}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (data.success) {
        // Remove from list
        setRequests(requests.filter(r => r._id !== id));
      } else {
        alert(data.error || `Failed to ${action} request`);
      }
    } catch (err) {
      console.error(`Error ${action}ing request`, err);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading inbox...</div>;

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-display font-bold text-burgundy-900 dark:text-amber-glow">Collaboration Inbox</h1>
      <p className="text-gray-600 dark:text-gray-300">Manage incoming requests to co-write stories.</p>

      <div className="space-y-4">
        {requests.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 dark:bg-gray-800 rounded-xl text-gray-500">
            You have no pending collaboration requests.
          </div>
        ) : (
          requests.map(req => (
            <div key={req._id} className="card p-6 shadow-card-md dark:shadow-dark-card rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold dark:text-white">
                  <span className="text-burgundy-900 dark:text-amber-glow">@{req.senderId?.username}</span> invited you to collaborate on <span className="italic">"{req.storyId?.title}"</span>
                </h3>
                {req.message && (
                  <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-800 rounded border-l-4 border-burgundy-300 dark:border-amber-glow/50 text-sm text-gray-700 dark:text-gray-300">
                    "{req.message}"
                  </div>
                )}
                <p className="text-xs text-gray-400 mt-2">Received: {new Date(req.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleAction(req._id, 'accept')}
                  className="px-6 py-2 bg-burgundy-900 text-white rounded hover:bg-burgundy-800 dark:bg-amber-glow dark:text-gray-900 font-medium transition-colors"
                >
                  Accept
                </button>
                <button 
                  onClick={() => handleAction(req._id, 'decline')}
                  className="px-6 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  Decline
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
