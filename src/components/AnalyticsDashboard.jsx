import React from 'react';
import '../index.css';

const stats = {
  totalUploads: 156,
  averageScore: 74.2,
  rarestUpload: 'Mercedes-Benz AMG GT R',
  rarestScore: 98.5,
  streakDays: 7,
};

function AnalyticsDashboard() {
  return (
    <div className="analytics-dashboard">
      <header className="analytics-header">
        <h1>Your Analytics</h1>
        <p>Discover insights about your vehicle uploads</p>
      </header>

      {/* Stats Grid */}
      <section className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#3B82F6' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="12" y1="18" x2="12" y2="18"></line>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.totalUploads}</span>
            <span className="stat-label">Total Uploads</span>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#10B981' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.averageScore}</span>
            <span className="stat-label">Avg. Score</span>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#F59E0B' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="7"></circle>
              <polyline points="8.21 13.89 7 23 12 20 17 23 18.18 21.33 12 17.77 5.82 21.33 7 14.41 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.rarestScore}</span>
            <span className="stat-label">Highest Score</span>
          </div>
        </article>
      </section>

      {/* Tier Distribution */}
      <section className="tier-distribution">
        <h2>Tier Distribution</h2>
        <div className="distribution-bar">
          <div className="tier-bar-item">
            <div className="tier-bar-header">
              <span className="tier-label" style={{ backgroundColor: '#6B7280' }}>Common</span>
              <span className="tier-value">35%</span>
            </div>
            <div className="tier-progress" style={{ backgroundColor: '#6B7280' }}>
              <div className="tier-fill" style={{ width: '35%', backgroundColor: '#6B7280' }}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AnalyticsDashboard;