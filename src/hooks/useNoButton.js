import { useState, useRef, useCallback } from 'react'

const NO_TEXTS = [
  'Non 😢',
  'Vraiment ? 🥺',
  'Tu es sûr(e) ? 💔',
  'Allez... 🙏',
  'S\'il te plaît 💕',
  'Juste un oui ? 🥹',
  'Réfléchis bien... 💭',
  'Le bouton Oui est là ! 👉',
  'Tu vas dire oui ! 😊'
]

const YES_GROWTH_FACTOR = 1.15

export const useNoButton = (noButtonRef, yesButtonRef) => {
  const [noClickCount, setNoClickCount] = useState(0)
  const [yesScale, setYesScale] = useState(1)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [noButtonText, setNoButtonText] = useState('Non')

  const isOverlapping = useCallback((rect1, rect2) => {
    return !(rect1.right < rect2.left || 
             rect1.left > rect2.right || 
             rect1.bottom < rect2.top || 
             rect1.top > rect2.bottom)
  }, [])

  const getRandomPosition = useCallback(() => {
    if (!noButtonRef.current || !yesButtonRef.current) return { x: 0, y: 0 }

    const noBtnRect = noButtonRef.current.getBoundingClientRect()
    const yesBtnRect = yesButtonRef.current.getBoundingClientRect()
    
    const noBtnBaseRect = {
      left: noBtnRect.left - noPosition.x,
      right: noBtnRect.right - noPosition.x,
      top: noBtnRect.top - noPosition.y,
      bottom: noBtnRect.bottom - noPosition.y,
      width: noBtnRect.width,
      height: noBtnRect.height
    }
    
    let attempts = 0
    const maxAttempts = 50
    let newX, newY
    
    do {
      const maxDistance = 150
      const angle = Math.random() * Math.PI * 2
      const distance = Math.random() * maxDistance + 50
      
      newX = Math.cos(angle) * distance
      newY = Math.sin(angle) * distance
      
      const virtualNoBtnRect = {
        left: noBtnBaseRect.left + newX,
        right: noBtnBaseRect.right + newX,
        top: noBtnBaseRect.top + newY,
        bottom: noBtnBaseRect.bottom + newY
      }
      
      const yesBtnWithMargin = {
        left: yesBtnRect.left - 30,
        right: yesBtnRect.right + 30,
        top: yesBtnRect.top - 30,
        bottom: yesBtnRect.bottom + 30
      }
      
      if (!isOverlapping(virtualNoBtnRect, yesBtnWithMargin)) {
        break
      }
      
      attempts++
    } while (attempts < maxAttempts)
    
    return { x: newX, y: newY }
  }, [noButtonRef, yesButtonRef, noPosition, isOverlapping])

  const handleNoButton = useCallback((e) => {
    e.preventDefault()
    const newCount = noClickCount + 1
    
    setNoClickCount(newCount)
    setYesScale(prevScale => prevScale * YES_GROWTH_FACTOR)
    setNoPosition(getRandomPosition())
    
    if (newCount <= NO_TEXTS.length) {
      setNoButtonText(NO_TEXTS[Math.min(newCount - 1, NO_TEXTS.length - 1)])
    }
  }, [noClickCount, getRandomPosition])

  return {
    noClickCount,
    yesScale,
    noPosition,
    noButtonText,
    handleNoButton
  }
}
