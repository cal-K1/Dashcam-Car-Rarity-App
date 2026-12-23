import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import { CardComponent, CollectionsGrid, Footer, Header, Hero } from '@components'

interface CardData {
  id: string
  name: string
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary'
  location: string
  value: number
  image?: string
}

// Card rarity configurations
const RARITY_CONFIGS = {
  Common: { color: '#94a3b8', gradient: 'from-slate-500 to-slate-600', glow: 'rgba(156, 163, 175, 0.5)' },
  Rare: { color: '#3b82f6', gradient: 'from-blue-500 to-indigo-600', glow: 'rgba(59, 130, 246, 0.6)' },
  Epic: { color: '#a855f7', gradient: 'from-purple-500 to-pink-600', glow: 'rgba(168, 85, 247, 0.6)' },
  Legendary: { color: '#fbbf24', gradient: 'from-amber-400 to-orange-500', glow: 'rgba(251, 191, 36, 0.8)' },
} as const

const sampleCards: CardData[] = [
  { id: '1', name: 'Buckingham Palace Pass', rarity: 'Legendary', location: 'London', value: 4500, image: '/placeholder-royal' },
  { id: '2', name: 'Tower Bridge Ticket', rarity: 'Epic', location: 'London', value: 1800 },
  { id: '3', name: 'Stonehenge Entry', rarity: 'Rare', location: 'Wiltshire', value: 950 },
  { id: '4', name: 'Edinburgh Castle', rarity: 'Common', location: 'Scotland', value: 320, image: '/placeholder-scotland' },
]

function App() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Collections Grid */}
      <CollectionsGrid cards={sampleCards} onCardHover={setHoveredCardId} mounted={mounted} />

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
