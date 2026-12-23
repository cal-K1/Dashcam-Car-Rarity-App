import { motion } from 'framer-motion'

interface HeaderProps {}

export function Header() {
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

export default Header