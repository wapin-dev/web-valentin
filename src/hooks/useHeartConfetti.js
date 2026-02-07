import { useCallback } from 'react'

export const useHeartConfetti = () => {
  const createHeartConfetti = useCallback(() => {
    const confettiCount = 50
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝']
    
    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const heart = document.createElement('div')
        heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]
        heart.style.position = 'fixed'
        heart.style.left = Math.random() * 100 + '%'
        heart.style.top = '-50px'
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px'
        heart.style.zIndex = '1000'
        heart.style.pointerEvents = 'none'
        heart.style.opacity = '1'
        
        const duration = Math.random() * 3 + 3
        const rotation = Math.random() * 360
        const drift = (Math.random() - 0.5) * 200
        
        heart.style.animation = `fall ${duration}s linear, drift ${duration}s ease-in-out`
        heart.style.setProperty('--drift', `${drift}px`)
        heart.style.setProperty('--rotation', `${rotation}deg`)
        
        document.body.appendChild(heart)
        
        setTimeout(() => {
          heart.remove()
        }, duration * 1000)
      }, i * 80)
    }
  }, [])

  return { createHeartConfetti }
}
