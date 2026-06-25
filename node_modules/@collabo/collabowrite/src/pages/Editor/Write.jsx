import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import useStory from '../../hooks/useStory';

const genres = ['Thriller', 'Short Story', 'Mystery', 'Poetry'];

const modules = {
  toolbar: [
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    ['clean']
  ]
};

const formats = [
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet'
];

export default function Write() {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [content, setContent] = useState('');
  const { createStory, loading, error } = useStory();
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = async (status) => {
    // Basic validation
    if (!title.trim() || !content.trim() || !genre) {
      alert('Please fill out the title, genre, and content.');
      return;
    }

    const res = await createStory(title, content, genre);
    if (res.success) {
      setSuccessMsg(`Story ${status === 'draft' ? 'saved as draft' : 'published'} successfully!`);
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-cream-200 dark:bg-obsidian-900 transition-colors duration-300 pt-20 px-4 md:px-8 pb-12">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header Action Bar */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-display text-3xl text-burgundy-900 dark:text-amber-glow">Writing Canvas</h1>
          <div className="flex gap-4">
            <button 
              onClick={() => handleSave('draft')}
              disabled={loading}
              className="px-6 py-2 rounded-full font-body font-semibold border border-burgundy-900 dark:border-amber-glow text-burgundy-900 dark:text-amber-glow hover:bg-burgundy-900 hover:text-white dark:hover:bg-amber-glow dark:hover:text-obsidian-900 transition-all disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Draft'}
            </button>
            <button 
              onClick={() => handleSave('publish')}
              disabled={loading}
              className="px-6 py-2 rounded-full font-body font-semibold bg-burgundy-900 dark:bg-amber-glow text-white dark:text-obsidian-900 hover:opacity-90 transition-all disabled:opacity-50"
            >
              {loading ? 'Publishing...' : 'Publish Story'}
            </button>
          </div>
        </div>

        {error && <div className="text-red-600 bg-red-100 p-3 rounded">{error}</div>}
        {successMsg && <div className="text-green-600 bg-green-100 p-3 rounded">{successMsg}</div>}

        <div className="card bg-white dark:bg-wine-900 border-none shadow-card-md dark:shadow-dark-card space-y-6 p-8">
          
          {/* Title Input */}
          <div>
            <input 
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter Story Title..."
              className="w-full bg-transparent font-display text-4xl text-gray-900 dark:text-cream-200 placeholder-gray-400 dark:placeholder-cream-200/50 border-none focus:ring-0 px-0 mb-4"
            />
          </div>

          {/* Genre Selector */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="py-1.5 pr-2 text-sm font-body font-bold text-gray-600 dark:text-cream-200/80">Primary Genre:</span>
            {genres.map(g => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-colors ${
                  genre === g
                    ? 'bg-burgundy-900 text-white dark:bg-amber-glow dark:text-obsidian-900'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-obsidian-900/50 dark:text-cream-200 dark:hover:bg-obsidian-900/80'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Rich Text Editor */}
          <div className="editor-container relative prose max-w-none dark:prose-invert">
            <style dangerouslySetInnerHTML={{__html: `
              .ql-toolbar {
                border: none !important;
                border-bottom: 1px solid rgba(156, 163, 175, 0.2) !important;
                font-family: 'Inter', sans-serif;
              }
              .dark .ql-toolbar .ql-stroke {
                stroke: #F5EFEB !important;
              }
              .dark .ql-toolbar .ql-fill {
                fill: #F5EFEB !important;
              }
              .ql-container {
                border: none !important;
                font-family: 'Inter', sans-serif !important;
                font-size: 1.1rem !important;
                min-height: 400px;
              }
              .ql-editor.ql-blank::before {
                color: rgba(156, 163, 175, 0.5) !important;
              }
            `}} />
            <ReactQuill 
              theme="snow"
              value={content}
              onChange={setContent}
              modules={modules}
              formats={formats}
              placeholder="Begin your story..."
              className="text-gray-800 dark:text-cream-200/90"
            />
          </div>
        </div>
        
      </div>
    </div>
  );
}
