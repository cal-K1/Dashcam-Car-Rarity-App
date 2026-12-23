import { motion } from 'framer-motion'

interface HeroProps {}

export function Hero() {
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

export default Hero