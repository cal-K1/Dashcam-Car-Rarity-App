import { motion } from 'framer-motion'
import CardComponent from './CardComponent'

interface CollectionsGridProps {
  cards: Array<{
    id: string;
    name: string;
    rarity: string;
    location: string;
    value: number;
    image?: string;
  }>;
  rarityConfig: Record<string, { gradient: string; color: string; glow: string }>;
}

export function CollectionsGrid({ cards, rarityConfig }: CollectionsGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <section id="collections" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Collections</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our comprehensive collection of UK commemorative cards, organized by category and rarity.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {cards.map((card) => (
            <motion.div key={card.id} variants={itemVariants} whileHover={{ scale: 1.02 }}>
              <CardComponent
                cardData={card}
                rarityConfig={rarityConfig}
                isHovered={false}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default CollectionsGrid