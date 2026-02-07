import { motion } from 'framer-motion'
import YesButton from './YesButton'
import NoButton from './NoButton'

const QuestionScreen = ({ 
  yesScale, 
  noPosition, 
  noButtonText, 
  onYesClick, 
  onNoInteract,
  yesButtonRef,
  noButtonRef,
  containerRef
}) => {
  return (
    <motion.div 
      className="container"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1 
        className="title"
        animate={{ 
          scale: [1, 1.02, 1] 
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        💖 Question Importante 💖
      </motion.h1>
      
      <motion.p 
        className="question"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Veux-tu être ma Valentine ? 🌹
      </motion.p>
      
      <div className="buttons-container" ref={containerRef}>
        <YesButton 
          scale={yesScale}
          onClick={onYesClick}
          buttonRef={yesButtonRef}
        />
        <NoButton
          text={noButtonText}
          position={noPosition}
          onInteract={onNoInteract}
          buttonRef={noButtonRef}
        />
      </div>
    </motion.div>
  )
}

export default QuestionScreen
