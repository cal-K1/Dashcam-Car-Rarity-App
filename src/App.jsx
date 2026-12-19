import React, { useState } from 'react';
import './index.css';
import UploadComponent from './components/DashcamUpload';
import RarityCard from './components/RarityCard';

function App() {
  const [result, setResult] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleResult = (data) => {
    setResult(data);
    setUploading(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🚗 UK Vehicle Card Rarity App</h1>
        <p className="subtitle">Upload your dashcam footage and discover the rarity of UK vehicles!</p>
      </header>

      <main className="app-main">
        <section className="upload-section">
          <div className="upload-container">
            <UploadComponent onUpload={handleResult} uploading={uploading} />
            
            {result && (
              <RarityCard 
                vehicleData={result} 
                onReset={() => setResult(null)}
              />
            )}
          </div>
        </section>

        <aside className="sidebar">
          <div className="info-card">
            <h2>📊 How It Works</h2>
            <ol>
              <li><strong>Upload:</strong> Select an image from your dashcam footage</li>
              <li><strong>Analyze:</strong> Our AI identifies the vehicle</li>
              <li><strong>Rarity:</strong> Get a rarity score and legendary tier card!</li>
            </ol>
          </div>

          <div className="info-card">
            <h2>🇬🇧 About Rarity Tiers</h2>
            <ul>
              <li><strong>Common:</strong> Everyday cars you see daily</li>
              <li><strong>Uncommon:</strong> Slightly more exclusive</li>
              <li><strong>Rare:</strong> Notable finds worth showing off!</li>
              <li><strong>Epic:</strong> Exceptional vehicles</li>
              <li><strong>Legendary:</strong> Extremely rare masterpieces!</li>
            </ul>
          </div>
        </aside>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 UK Vehicle Rarity App | Made with ❤️ for vehicle enthusiasts</p>
      </footer>
    </div>
  );
}

export default App;