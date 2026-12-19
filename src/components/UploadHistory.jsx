import React, { useState } from 'react';
import '../index.css';

const sampleUploads = [
  { id: 1, name: 'Mercedes-Benz AMG GT R', tier: 'Legendary', score: 98.5, date: '2024-01-15', status: 'completed' },
  { id: 2, name: 'Lambo Huracan LP 610-4', tier: 'Epic', score: 87.3, date: '2024-01-14', status: 'completed' },
  { id: 3, name: 'Porsche 911 GT3 RS', tier: 'Rare', score: 72.1, date: '2024-01-12', status: 'completed' },
  { id: 4, name: 'Audi R8 V10', tier: 'Uncommon', score: 65.8, date: '2024-01-10', status: 'processing' },
  { id: 5, name: 'BMW M4 GTS', tier: 'Rare', score: 71.5, date: '2024-01-08', status: 'completed' },
];

function UploadHistory() {
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'failed'
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUploads = sampleUploads.filter((upload) => {
    if (filter !== 'all' && upload.status !== filter) return false;
    if (searchTerm && !upload.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="upload-history">
      <header className="history-header">
        <h1>Upload History</h1>
        <input
          type="text"
          placeholder="Search vehicles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="history-search"
        />
      </header>

      {/* Filter Tabs */}
      <nav className="filter-tabs">
        <button
          className={`tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`tab ${filter === 'processing' ? 'active' : ''}`}
          onClick={() => setFilter('processing')}
        >
          Processing
        </button>
        <button
          className={`tab ${filter === 'failed' ? 'active' : ''}`}
          onClick={() => setFilter('failed')}
        >
          Failed
        </button>
      </nav>

      {/* Upload List */}
      <div className="history-list">
        {filteredUploads.length === 0 ? (
          <div className="empty-state">
            <p>No uploads found matching your criteria.</p>
          </div>
        ) : (
          filteredUploads.map((upload) => (
            <article key={upload.id} className="history-item">
              <div className="history-thumbnail">
                <span className="tier-badge" style={{ backgroundColor: getTierColor(upload.tier) }}>
                  {upload.tier}
                </span>
              </div>
              <div className="history-content">
                <h3>{upload.name}</h3>
                <p className="history-meta">Score: {upload.score}</p>
                <time className="history-date">{upload.date}</time>
                <span
                  className={`status-badge ${upload.status}`}
                  style={{ backgroundColor: getStatusColor(upload.status) }}
                >
                  {upload.status.charAt(0).toUpperCase() + upload.status.slice(1)}
                </span>
              </div>
              <div className="history-actions">
                <button className="btn btn-secondary btn-small">View Details</button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Legend */}
      <footer className="history-footer">
        <div className="legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#3B82F6' }}></span>
          <span>Legendary</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#A855F7' }}></span>
          <span>Epic</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#3B82F6' }}></span>
          <span>Rare</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#10B981' }}></span>
          <span>Uncommon</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#6B7280' }}></span>
          <span>Common</span>
        </div>
      </footer>
    </div>
  );
}

function getTierColor(tier) {
  const colors = {
    Legendary: '#F43F5E',
    Epic: '#A855F7',
    Rare: '#3B82F6',
    Uncommon: '#10B981',
    Common: '#6B7280',
  };
  return colors[tier] || '#6B7280';
}

function getStatusColor(status) {
  const colors = {
    completed: '#10B981',
    processing: '#F59E0B',
    failed: '#EF4444',
  };
  return colors[status] || '#6B7280';
}

export default UploadHistory;