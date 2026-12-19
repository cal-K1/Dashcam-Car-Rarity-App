import React from 'react';
import '../index.css';

const RARITY_TIERS = [
  { name: 'Common', color: '#6B7280', gradient: 'from-gray-600 to-gray-500' },
  { name: 'Uncommon', color: '#10B981', gradient: 'from-emerald-500 to-emerald-400' },
  { name: 'Rare', color: '#3B82F6', gradient: 'from-blue-500 to-blue-400' },
  { name: 'Epic', color: '#A855F7', gradient: 'from-purple-500 to-purple-400' },
  { name: 'Legendary', color: '#F43F5E', gradient: 'from-red-500 to-red-400' },
];

function RarityCard({ vehicleData, onReset }) {
  const { tier, vehicle_name, score, image_url } = vehicleData;
  
  const rarityInfo = RARITY_TIERS[tier];

  return (
    <div className="rarity-card-container">
      <article className={`rarity-card ${tier.toLowerCase()}`}>
        {/* Card Header */}
        <div className="card-header">
          <div className="rarity-badge" style={{ backgroundColor: rarityInfo.color }}>
            <span className="badge-dot"></span>
            {tier}
          </div>
          
          <h3 className="vehicle-name">{vehicle_name}</h3>
        </div>

        {/* Vehicle Image */}
        <figure className="card-image">
          <img 
            src={image_url} 
            alt={vehicle_name || 'Vehicle'} 
            className="rarity-image"
          />
          <div className="image-overlay"></div>
        </figure>

        {/* Card Stats */}
        <div className="card-stats">
          <div className="stat-item">
            <span className="stat-label">Rarity Score</span>
            <span className="stat-value">{score}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Vehicle Type</span>
            <span className="stat-value capitalize">{vehicle_name?.split(' ')?.[0]}</span>
          </div>
        </div>

        {/* Card Actions */}
        <footer className="card-footer">
          <p className="rarity-description">
            {tier === 'Common' && "An everyday vehicle you see on the road daily!"}
            {tier === 'Uncommon' && "A slightly more exclusive find than your average car."}
            {tier === 'Rare' && "A notable find that deserves a spot in your collection!"}
            {tier === 'Epic' && "An exceptional vehicle that stands out from the rest!"}
            {tier === 'Legendary' && "An extremely rare masterpiece! Truly exceptional!"}
          </p>
          
          <button 
            onClick={onReset}
            className="reset-button"
            aria-label="Reset and upload new image"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
            Upload Another Vehicle
          </button>
        </footer>
      </article>

      {/* Tier Border Effect */}
      <div className={`card-border ${tier.toLowerCase()}`}>
        {tier === 'Common' && (
          <>
            <div className="border-layer border-gray-300"></div>
            <div className="border-layer border-gray-400"></div>
          </>
        )}
        {tier === 'Uncommon' && (
          <>
            <div className="border-layer border-emerald-500"></div>
            <div className="border-layer border-emerald-600"></div>
          </>
        )}
        {tier === 'Rare' && (
          <>
            <div className="border-layer border-blue-500"></div>
            <div className="border-layer border-blue-600"></div>
          </>
        )}
        {tier === 'Epic' && (
          <>
            <div className="border-layer border-purple-500"></div>
            <div className="border-layer border-purple-600"></div>
          </>
        )}
        {tier === 'Legendary' && (
          <>
            <div className="border-layer border-red-500"></div>
            <div className="border-layer border-red-600"></div>
          </>
        )}
      </div>
    </div>
  );
}

export default RarityCard;