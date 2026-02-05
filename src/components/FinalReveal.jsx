import React, { useEffect, useState } from 'react'

const lines = [
  'In a world full of choices,',
  "I'd choose you — today and always.",
  'Will you be my Valentine? 💞'
]

export default function FinalReveal() {
  const [visible, setVisible] = useState([false, false, false])
  const [linesDone, setLinesDone] = useState(false)
  const [yesClicked, setYesClicked] = useState(false)
  const [showYesText, setShowYesText] = useState(false)
  const [confettiKeys, setConfettiKeys] = useState([])
  const [noTapCount, setNoTapCount] = useState(0)
  const [noGone, setNoGone] = useState(false)
  const [showNoPrompt, setShowNoPrompt] = useState(false)
  const [yesHighlight, setYesHighlight] = useState(false)
  const [yesExploding, setYesExploding] = useState(false)

  useEffect(() => {
    // reveal lines one by one (faster)
    const timers = []
    const base = 200
    const gap = 400
    lines.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setVisible(v => {
            const next = [...v]
            next[i] = true
            return next
          })
        }, base + i * gap)
      )
    })
    // mark done shortly after last line
    timers.push(setTimeout(() => setLinesDone(true), base + (lines.length - 1) * gap + 220))
    return () => timers.forEach(clearTimeout)
  }, [])

  const noMessages = ['NO 🙃', 'Are you sure?', 'Think again 😌']

  function handleYes() {
    if (yesClicked) return
    setYesClicked(true)
    // add confetti burst keys to trigger animation
    setConfettiKeys(keys => [...keys, Date.now()])
    // softer background glow via class toggle
    // hide any prompt immediately so it won't be visible during YES animation
    setShowNoPrompt(false)
    setYesHighlight(true)
    // trigger heart explosion animation, then show final permanent text
    setYesExploding(true)
    const D = 1400
    setTimeout(() => {
      setYesExploding(false)
      setShowYesText(true)
    }, D)
  }

  function handleNo() {
    const msgs = noMessages
    const newCount = noTapCount + 1
    // If this was the last allowed tap, fade out the button
    if (newCount >= msgs.length) {
      setNoTapCount(newCount)
      setNoGone(true)
      // after fade animation, highlight YES and show playful prompt
      setTimeout(() => {
        setYesHighlight(true)
        setShowNoPrompt(true)
      }, 450)
    } else {
      setNoTapCount(newCount)
    }
  }

  return (
    <div className={`screen final-screen ${yesClicked ? 'warm-glow' : ''}`}>
      <div className="floating-hearts">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={`fheart fh-${i}`} />
        ))}
      </div>

      <div className="final-content">
        <div className="final-lines">
          {lines.map((line, i) => (
            <div
              key={i}
              className={`final-line ${visible[i] ? 'show' : ''} ${
                i === lines.length - 1 ? 'big' : ''
              }`}
            >
              {i === lines.length - 1 && yesClicked ? 'Thank you for being my Valentine 💞' : line}
            </div>
          ))}
        </div>

        {!showYesText && (
          <div className="final-buttons">
          <div className="yes-wrap">
            <button
              className={`yes ${yesClicked ? 'clicked' : ''} ${yesHighlight ? 'hilight' : ''}`}
              onClick={handleYes}
            >
              YES 💖
            </button>
            {confettiKeys.map(k => (
              <span key={k} className="yes-burst" />
            ))}

            {yesExploding && (
              <div className="heart-explode" aria-hidden>
                {Array.from({ length: 8 }).map((_, i) => {
                  // different directions for pieces
                  const offsets = [
                    ['-84px', '-36px'],
                    ['-56px', '-86px'],
                    ['-12px', '-110px'],
                    ['40px', '-96px'],
                    ['94px', '-46px'],
                    ['72px', '6px'],
                    ['28px', '72px'],
                    ['-44px', '62px']
                  ]
                  const [tx, ty] = offsets[i]
                  return (
                    <span
                      key={i}
                      className="heart-piece"
                      style={{ '--tx': tx, '--ty': ty }}
                    />
                  )
                })}
              </div>
            )}
          </div>

          {!noGone && (
            <button
              className={`no tap-${Math.min(noTapCount, 3)}`}
              onClick={handleNo}
            >
              {noMessages[Math.min(noTapCount, noMessages.length - 1)]}
            </button>
          )}
          </div>
        )}

        {showYesText && <div className="yes-result final-result">You just made my day 🙈💕</div>}
        {showNoPrompt && (
          <div className="yes-prompt">Looks like you don't have any other choice 😜👆</div>
        )}
      </div>
    </div>
  )
}
