function FoodItem({ label, position }) {
  // Determine arrow positioning based on position
  const get_arrow_position = () => {
    switch(position) {
      case 'top-left':
        return { top: '20%', left: '100%', transform: 'rotate(-45deg)' }
      case 'top-right':
        return { top: '100%', right: '50%', transform: 'rotate(90deg)' }
      case 'bottom-left':
        return { bottom: '100%', left: '50%', transform: 'rotate(-90deg)' }
      case 'bottom-right':
        return { bottom: '20%', right: '100%', transform: 'rotate(45deg)' }
      default:
        return {}
    }
  }

  const get_label_position = () => {
    switch(position) {
      case 'top-left':
        return 'ml-4 mt-2'
      case 'top-right':
        return 'mx-auto text-center -mt-4'
      case 'bottom-left':
        return 'mx-auto text-center mb-4'
      case 'bottom-right':
        return 'mr-4 mt-2 text-right'
      default:
        return ''
    }
  }

  return (
    <div className="relative">
      {/* Label with arrow */}
      <div className={`relative ${get_label_position()}`}>
        <div className="text-white font-handwriting text-xl mb-2 whitespace-nowrap z-10 relative">
          {label}
        </div>
        
        {/* Curved Arrow pointing to food */}
        <svg 
          className="absolute text-white opacity-80 w-20 h-20"
          style={get_arrow_position()}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d={position === 'top-left' || position === 'bottom-right' 
              ? "M9 5l7 7-7 7" 
              : "M5 9l7 7 7-7"
            } 
          />
        </svg>
      </div>

      {/* Food placeholder image */}
      <div className="w-full h-48 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center shadow-2xl mt-4">
        <div className="text-white text-lg font-semibold opacity-80 text-center px-4">
          {label.split('/')[0].trim()} Placeholder
        </div>
      </div>
    </div>
  )
}

export default FoodItem

