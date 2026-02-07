import { motion } from 'framer-motion'

const hearts = [
  { delay: 0, duration: 8, left: '10%', top: '20%' },
  { delay: 2, duration: 6, left: '70%', top: '40%' },
  { delay: 1, duration: 7, left: '30%', top: '60%' },
  { delay: 3, duration: 9, left: '80%', top: '70%' },
  { delay: 4, duration: 5, left: '50%', top: '10%' },
  { delay: 2.5, duration: 6.5, left: '90%', top: '30%' },
]

const HeartBackground = () => {
  return (
    <div className="hearts-background">
      {hearts.map((heart, index) => (
        <motion.div
          key={index}
          className="heart"
          style={{ left: heart.left, top: heart.top }}
          animate={{
            y: [-30, 0, -30],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}

export default HeartBackground
