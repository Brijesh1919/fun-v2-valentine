import React, { useEffect, useState } from 'react'

// LoveMeter: fake analysis with jumping progress and messages.
export default function LoveMeter({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [msgIndex, setMsgIndex] = useState(0)
  const messages = [
    'Measuring smiles… 😊',
    'Counting laughs… 😂',
    'Detecting kindness… ✨',
    'Final result ready 💞',
    'Reason: Too perfect 💖'
  ]

  useEffect(() => {
    // sequence of jumps and messages
    const seq = [35, 78, 99, 120]
    let t = 0
    const timers = []
    seq.forEach((val, i) => {
      t += 900 + i * 300
      timers.push(
        setTimeout(() => {
          setProgress(val)
          setMsgIndex(i + 1)
        }, t)
      )
    })

    // after final, wait then move on
    timers.push(
      setTimeout(() => {
        // slight delay for sparkle to be seen
        onComplete()
      }, t + 1100)
    )

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <div className="screen meter-screen">
      <div className="meter-top">Analyzing connection… 🧠💞</div>
      <div className="meter-box">
        <div className="meter-bar">
          <div
            className={`meter-fill ${progress > 100 ? 'overflow' : ''}`}
            style={{ width: `${Math.min(progress, 140)}%` }}
          />
        </div>
        <div className="meter-percent">{progress}%</div>
        <div className="meter-msg">{messages[Math.max(0, msgIndex - 1)]}</div>
      </div>
    </div>
  )
}
