import { motion } from 'framer-motion'

const YesButton = ({ scale, onClick, buttonRef }) => {
  return (
    <motion.button
      ref={buttonRef}
      className="btn btn-yes"
      onClick={onClick}
      animate={{ scale }}
      whileHover={{ scale: scale * 1.05 }}
      whileTap={{ scale: scale * 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      Oui ! 💕
    </motion.button>
  )
}

export default YesButton
