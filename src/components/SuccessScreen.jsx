import { motion } from 'framer-motion'
import { useEffect } from 'react'

const SuccessScreen = ({ onMount }) => {
  useEffect(() => {
    onMount()
  }, [onMount])

  return (
    <motion.div 
      className="container"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 200, 
        damping: 20,
        duration: 0.8 
      }}
    >
      <motion.h1 
        className="title celebration"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 0.6,
          times: [0, 0.5, 0.8, 1]
        }}
      >
        🎉 Youpi ! 🎉
      </motion.h1>
      
      <motion.p 
        className="success-message"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Je savais que tu dirais oui ! 💖
      </motion.p>
      
      <div className="celebration-hearts">
        {['❤️', '💕', '💖'].map((emoji, index) => (
          <motion.span
            key={index}
            className="big-heart"
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 1,
              delay: index * 0.2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default SuccessScreen
