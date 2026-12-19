import React, { useState } from 'react';
import '../index.css';

function ShareableCard({ vehicleData, onClose }) {
  const [copied, setCopied] = useState(false);
  const [shareType, setShareType] = useState('link'); // 'link' or 'copy'

  const generateShareLink = () => {
    // Simulated share link generation
    return `https://ukvehiclerarity.app/share/${vehicleData.id || Math.random().toString(36).substring(7)}`;
  };

  const handleCopy = async () => {
    const shareLink = generateShareLink();
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const tierColors = {
    Common: '#6B7280',
    Uncommon: '#10B981',
    Rare: '#3B82F6',
    Epic: '#A855F7',
    Legendary: '#F43F5E',
  };

  return (
    <div className="shareable-card-wrapper">
      <article className="share-card" style={{ borderLeftColor: tierColors[vehicleData.tier] }}>
        {/* Share Header */}
        <header className="share-header">
          <div className="share-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </div>
          <h3>Share this Vehicle</h3>
        </header>

        {/* Vehicle Info */}
        <div className="share-body">
          <div className="share-vehicle-info">
            <span className="tier-indicator" style={{ backgroundColor: tierColors[vehicleData.tier] }}>
              {vehicleData.tier}
            </span>
            <h2>{vehicleData.vehicle_name}</h2>
            <p className="share-description">
              This is a {vehicleData.tier.toLowerCase()} rarity vehicle with a score of {vehicleData.score}!
            </p>
          </div>

          {/* Share Actions */}
          <div className="share-actions">
            <button
              onClick={handleCopy}
              className={`btn ${copied ? 'btn-success' : 'btn-secondary'} btn-share`}
            >
              {copied ? (
                <>✓ Copied!</>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 7h.01"></path>
                    <path d="M8 7H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"></path>
                    <path d="M3 7h0"></path>
                    <polyline points="16 11 21 6 21 11"></polyline>
                    <line x1="21" y1="11" x2="21" y2="6"></line>
                  </svg>
                  Copy Link
                </>
              )}
            </button>

            <button
              onClick={() => setShareType(shareType === 'link' ? 'copy' : 'link')}
              className="btn btn-secondary btn-share"
            >
              {shareType === 'link' ? (
                <>🔗 Copy Link</>
              ) : (
                <>␛ Paste Here</>
              )}
            </button>
          </div>

          {/* Share Preview */}
          <div className="share-preview">
            <p className="preview-label">Share preview:</p>
            <code className="share-link-preview">
              {generateShareLink()}
            </code>
          </div>
        </div>

        {/* Footer */}
        <footer className="share-footer">
          <button onClick={onClose} className="close-button">
            ✕ Close
          </button>
        </footer>

        {/* Decorative Elements */}
        <div className="share-decoration top-left"></div>
        <div className="share-decoration bottom-right"></div>
      </article>
    </div>
  );
}

export default ShareableCard;