import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Type definitions for card data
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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.2
      } 
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  // Header Component
  function Header() {
    return (
      <motion.header 
        className="bg-white border-b-4 border-blue-600 shadow-md"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="w-10 h-10 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L1 21h22L12 2zm0 5.41L18.59 19H5.41L12 7.41zM11 10v4h2v-4h-2zm0 6v4h2v-4h-2z"/>
            </svg>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">UK Card Collection</h1>
              <p className="text-sm text-blue-600 font-medium">Official Tourist Passes</p>
            </div>
          </div>
          
          <div className="hidden sm:flex gap-8 text-gray-700">
            <span className="font-semibold">Browse Cards</span>
            <span className="font-semibold">Our Story</span>
            <span className="font-semibold">Contact Us</span>
          </div>
        </div>
      </motion.header>
    )
  }

  // Hero Section Component
  function Hero() {
    return (
      <section className="relative bg-gradient-to-b from-blue-50 to-white overflow-hidden py-16 sm:py-24">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full bg-blue-100 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 rounded-full bg-purple-100 opacity-50 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900">
              Discover the Magic of Britain
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore iconic landmarks across the UK through our exclusive collection of commemorative cards. 
              Each pass grants you special access and uncovers hidden stories behind Britain's most famous attractions.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition-colors"
              >
                Browse All Cards
              </motion.button>
              
              <motion.a 
                href="#collections"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-gray-700 font-bold rounded-full shadow-md border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
              >
                View Collections
              </motion.a>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">15+</div>
                <div className="text-sm text-gray-500 mt-1">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">48</div>
                <div className="text-sm text-gray-500 mt-1">Cities</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">800+</div>
                <div className="text-sm text-gray-500 mt-1">Attractions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500">12.5k</div>
                <div className="text-sm text-gray-500 mt-1">Cards Issued</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  // Collection Grid Component
  function CollectionsGrid() {
  }

  if (!mounted) return null
