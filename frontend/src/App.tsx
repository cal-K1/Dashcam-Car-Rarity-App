import { useState } from 'react';
import { Header } from './components/Header';
import { ProcessingStages } from './components/ProcessingStages';
import { CollectionsGrid } from './components/CollectionsGrid';
import { Footer } from './components/Footer';

// RARITY_COLORS must be defined before App.tsx can import it
import { RARITY_COLORS } from './utils/rarity-config';

interface CardData {
  id: string;
  name: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  location: string;
  value: number;
  image?: string;
}

const sampleCards: CardData[] = [
  { id: '1', name: 'Buckingham Palace Pass', rarity: 'Legendary', location: 'London', value: 4500, image: '/placeholder-royal' },
  { id: '2', name: 'Tower Bridge Ticket', rarity: 'Epic', location: 'London', value: 1800 },
  { id: '3', name: 'Stonehenge Entry', rarity: 'Rare', location: 'Wiltshire', value: 950 },
  { id: '4', name: 'Edinburgh Castle', rarity: 'Common', location: 'Scotland', value: 320, image: '/placeholder-scotland' },
];

function App() {
  // Demo mode - simplified processing state
  const [isProcessing, setIsProcessing] = useState(false);

  // Demo processing stages with required props for ProcessingStages component
  const processingStages = [
    { name: 'Analyzing Footage', description: 'Processing video files and extracting vehicle data', completed: false, current: true },
    { name: 'Identifying Vehicles', description: 'Detecting and categorizing vehicles in the footage', completed: false, current: false },
    { name: 'Assigning Rarities', description: 'Evaluating vehicles against rarity criteria', completed: false, current: false },
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setIsProcessing(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-1 p-6">
        {!isProcessing ? (
          /* Upload Section */
          <>
            {/* Hero Section */}
            <div className="text-center mb-8">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                UK Card Rarity App
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover rare collectible cards with AI-powered rarity detection.
              </p>
            </div>

            {/* File Upload Area */}
            <div className="max-w-xl w-full text-center mb-8">
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white font-semibold py-6 px-12 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 inline-block"
              >
                📁 Choose Vehicle Video
                <input
                  id="file-upload"
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </label>

              {/* Upload preview */}
              {isProcessing && (
                <>
                  <p className="text-slate-600 mt-4 mb-2">Processing video...</p>
                  <ProcessingStages
                    stages={processingStages}
                    progress={0}
                  />
                </>
              )}

              {/* Empty state hint */}
              {!isProcessing && (
                <p className="text-slate-400 mt-4 text-sm">
                  Upload any video file to process vehicle footage and discover card rarities
                </p>
              )}
            </div>

            {/* Collections Grid */}
            <CollectionsGrid cards={sampleCards} rarityConfig={RARITY_COLORS} />
          </>
        ) : (
          /* Processing View */
          <ProcessingStages
            stages={processingStages}
            progress={0}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
