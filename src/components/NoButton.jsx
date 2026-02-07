import { motion } from 'framer-motion'

const NoButton = ({ text, position, onInteract, buttonRef }) => {
  return (
    <motion.button
      ref={buttonRef}
      className="btn btn-no"
      onMouseEnter={onInteract}
      onTouchStart={onInteract}
      onClick={onInteract}
      animate={{ 
        x: position.x, 
        y: position.y 
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ 
        type: "spring", 
        stiffness: 500, 
        damping: 25 
      }}
    >
      {text}
    </motion.button>
  )
}

export default NoButton
