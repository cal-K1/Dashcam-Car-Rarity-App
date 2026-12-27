export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  licensePlate: string;
  imageUrl: string;
  location: string;
  speedMph: number;
  timestamp: string;
}

export interface VideoFile {
  id: string;
  file: File;
  previewUrl?: string;
}

export interface ProcessingStage {
  name: string;
  description: string;
  completed: boolean;
  current: boolean;
}

export type RarityConfig = Record<string, { color: string; gradient: string; glow: string; icon: string }>;
