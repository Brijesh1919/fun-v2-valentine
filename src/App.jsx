import React, { useState } from 'react'
import HeartGame from './components/HeartGame'
import LoveMeter from './components/LoveMeter'
import FinalReveal from './components/FinalReveal'

export default function App() {
  const [screen, setScreen] = useState('game') // 'game' | 'meter' | 'final'

  return (
    <div className={`app-screen ${screen}`}>
      {screen === 'game' && (
        <HeartGame onWin={() => setScreen('meter')} />
      )}

      {screen === 'meter' && (
        <LoveMeter onComplete={() => setScreen('final')} />
      )}

      {screen === 'final' && <FinalReveal />}
    </div>
  )
}
