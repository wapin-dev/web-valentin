import { useState, useRef } from 'react'
import HeartBackground from './components/HeartBackground'
import QuestionScreen from './components/QuestionScreen'
import SuccessScreen from './components/SuccessScreen'
import { useNoButton } from './hooks/useNoButton'
import { useHeartConfetti } from './hooks/useHeartConfetti'

function App() {
  const [showSuccess, setShowSuccess] = useState(false)
  
  const noButtonRef = useRef(null)
  const yesButtonRef = useRef(null)
  const containerRef = useRef(null)

  const {
    yesScale,
    noPosition,
    noButtonText,
    handleNoButton
  } = useNoButton(noButtonRef, yesButtonRef)

  const { createHeartConfetti } = useHeartConfetti()

  const handleYesClick = () => {
    setShowSuccess(true)
  }

  return (
    <>
      <HeartBackground />
      
      {!showSuccess ? (
        <QuestionScreen
          yesScale={yesScale}
          noPosition={noPosition}
          noButtonText={noButtonText}
          onYesClick={handleYesClick}
          onNoInteract={handleNoButton}
          yesButtonRef={yesButtonRef}
          noButtonRef={noButtonRef}
          containerRef={containerRef}
        />
      ) : (
        <SuccessScreen onMount={createHeartConfetti} />
      )}
    </>
  )
}

export default App
