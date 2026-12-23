interface FooterProps {}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-white text-lg font-bold">UK Card Collection</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Preserving Britain's heritage one card at a time.
            </p>
          </div>
          
          {/* Copyright */}
          <div className="text-center md:text-right text-sm text-gray-500">
            <p>&copy; 2024 UK Card Collection. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer