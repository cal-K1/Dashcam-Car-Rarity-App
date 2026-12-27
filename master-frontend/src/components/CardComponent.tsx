import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface CardProps {
  cardData: { id: string; name: string; rarity: string; location: string; value: number; image?: string }
  rarityConfig: any
  isHovered: boolean
}

export default function CardComponent({ cardData, rarityConfig, isHovered }: CardProps) {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => { setIsVisible(true) }, [])

  return (
    <motion.div
      className={`rounded-2xl shadow-lg bg-gradient-to-r ${rarityConfig.gradient} border-4 transition-all duration-300 hover:scale-105` as const}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="h-24 bg-gradient-to-r p-4 flex items-center justify-between">
        <span className="text-white font-black text-xl drop-shadow-md">{cardData.name}</span>
        <span className={`px-2 py-1 rounded text-xs font-bold uppercase text-white bg-black/50`} style={{ color: rarityConfig.color }}>{cardData.rarity}</span>
      </div>
      <div className="p-3 bg-white min-h-[150px]">
        {cardData.image ? (
          <img src={cardData.image} alt={cardData.name} className="w-full h-24 object-cover rounded mb-2" />
        ) : (
          <div className={`text-3xl`} style={{ textShadow: `0 0 10px ${rarityConfig.glow}` }}>🏛️</div>
        )}
        <p className="text-gray-600 text-xs text-center">{cardData.location}</p>
      </div>
      <div className={`h-10 flex items-center justify-center`} style={{ backgroundColor: isHovered ? rarityConfig.color : '#e2e8f0' }}>
        <span className="text-white font-bold text-lg">£{cardData.value.toLocaleString()}</span>
      </div>
    </motion.div>
  )
}