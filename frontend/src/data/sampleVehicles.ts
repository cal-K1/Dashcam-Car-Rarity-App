import type { Vehicle } from '@/types';

export const rarityConfig: Record<string, { color: string; gradient: string; glow: string; icon: string }> = {
  Common: { color: '#94a3b8', gradient: 'from-slate-500 to-slate-600', glow: 'rgba(156, 163, 175, 0.5)', icon: '🅼' },
  Rare: { color: '#3b82f6', gradient: 'from-blue-500 to-indigo-600', glow: 'rgba(59, 130, 246, 0.6)', icon: '🔵' },
  Epic: { color: '#a855f7', gradient: 'from-purple-500 to-pink-600', glow: 'rgba(168, 85, 247, 0.6)', icon: '💜' },
  Legendary: { color: '#fbbf24', gradient: 'from-amber-400 to-orange-500', glow: 'rgba(251, 191, 36, 0.8)', icon: '🔥' },
};

export const sampleVehicles: Vehicle[] = [
  {
    id: 'demo-1',
    make: 'Bentley',
    model: 'Continental GT',
    year: 2019,
    rarity: 'Legendary',
    licensePlate: 'BLW 123K',
    imageUrl: 'https://images.unsplash.com/photo-1563720428895-c8f19c4dc3db?q=80&w=600&auto=format&fit=crop',
    location: 'Westminster Bridge',
    speedMph: 35,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    make: 'Porsche',
    model: '911 Carrera',
    year: 2020,
    rarity: 'Epic',
    licensePlate: 'POS 456H',
    imageUrl: 'https://images.unsplash.com/photo-1503376780300-74a43a979c93?q=80&w=600&auto=format&fit=crop',
    location: 'London Eye Road',
    speedMph: 42,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'demo-3',
    make: 'Jaguar',
    model: 'F-Type R',
    year: 2018,
    rarity: 'Rare',
    licensePlate: 'JAG 789X',
    imageUrl: 'https://images.unsplash.com/photo-1533473399302-aa4f53a3a016?q=80&w=600&auto=format&fit=crop',
    location: 'Tower Bridge Approach',
    speedMph: 55,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'demo-4',
    make: 'Land Rover',
    model: 'Defender',
    year: 2021,
    rarity: 'Common',
    licensePlate: 'LRD 012P',
    imageUrl: 'https://images.unsplash.com/photo-1609520236841-b75c4a43e5d8?q=80&w=600&auto=format&fit=crop',
    location: 'Hyde Park Corner',
    speedMph: 28,
    timestamp: new Date().toISOString(),
  },
];

export const rarityColors = {
  Common: { bg: 'bg-slate-500', text: 'text-slate-200' },
  Rare: { bg: 'bg-blue-500', text: 'text-blue-100' },
  Epic: { bg: 'bg-purple-500', text: 'text-purple-100' },
  Legendary: { bg: 'bg-amber-400', text: 'text-amber-200' },
};
