import React, { useState } from 'react';
import '../index.css';

const recentUploads = [
  { id: 1, name: 'Mercedes-Benz AMG GT R', tier: 'Legendary', score: 98.5, date: '2 hours ago' },
  { id: 2, name: 'Lambo Huracan LP 610-4', tier: 'Epic', score: 87.3, date: '5 hours ago' },
  { id: 3, name: 'Porsche 911 GT3 RS', tier: 'Rare', score: 72.1, date: '1 day ago' },
  { id: 4, name: 'Audi R8 V10', tier: 'Uncommon', score: 65.8, date: '2 days ago' },
];

function Dashboard() {
  const [activeTab, setActiveTab] = useState('recent');
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <nav className="dashboard-tabs">
          <button
            className={`tab ${activeTab === 'recent' ? 'active' : ''}`}
            onClick={() => setActiveTab('recent')}
          >
            Recent Uploads
          </button>
          <button
            className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            Favorites ({favorites.length})
          </button>
          <button
            className={`tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            History
          </button>
        </nav>
      </header>

      {activeTab === 'recent' && (
        <main className="dashboard-main">
          <h2>Your Recent Uploads</h2>
          <div className="uploads-grid">
            {recentUploads.map((upload) => (
              <div key={upload.id} className="upload-card">
                <div className="upload-header">
                  <span className={`tier-badge ${upload.tier.toLowerCase()}`}>{upload.tier}</span>
                  <button
                    onClick={() => toggleFavorite(upload.id)}
                    className={`favorite-btn ${favorites.includes(upload.id) ? 'active' : ''}`}
                  >
                    ★
                  </button>
                </div>
                <h3>{upload.name}</h3>
                <p className="upload-meta">Score: {upload.score}</p>
                <p className="upload-date">{upload.date}</p>
              </div>
            ))}
          </div>
        </main>
      )}

      {activeTab === 'favorites' && (
        <main className="dashboard-main">
          <h2>Your Favorite Vehicles</h2>
          {favorites.length === 0 ? (
            <div className="empty-state">
              <p>No favorites yet. Upload some vehicles!</p>
            </div>
          ) : (
            <div className="uploads-grid">
              {recentUploads.filter((u) => favorites.includes(u.id)).map((upload) => (
                <div key={upload.id} className="upload-card">
                  <div className="upload-header">
                    <span className={`tier-badge ${upload.tier.toLowerCase()}`}>{upload.tier}</span>
                    <button
                      onClick={() => toggleFavorite(upload.id)}
                      className="favorite-btn active"
                    >
                      ★
                    </button>
                  </div>
                  <h3>{upload.name}</h3>
                  <p className="upload-meta">Score: {upload.score}</p>
                  <p className="upload-date">{upload.date}</p>
                </div>
              ))}
            </div>
          )}
        </main>
      )}

      {activeTab === 'history' && (
        <main className="dashboard-main">
          <h2>Upload History</h2>
          <div className="timeline-container">
            <div className="timeline">
              {recentUploads.map((upload, index) => (
                <div key={upload.id} className="timeline-item">
                  <div className={`timeline-dot ${upload.tier.toLowerCase()}`></div>
                  <div className="timeline-content">
                    <h4>{upload.name}</h4>
                    <p>Tier: {upload.tier} | Score: {upload.score}</p>
                    <time>{upload.date}</time>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

export default Dashboard;