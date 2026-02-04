import React, { useEffect, useRef, useState } from 'react'

// HeartGame: a playful catch-the-heart mini-game.
// Props: onWin() called when player reaches 3 catches.
export default function HeartGame({ onWin }) {
  const containerRef = useRef(null)
  const playAreaRef = useRef(null)
  const heartRef = useRef(null)
  const hudRef = useRef(null)
  const [pos, setPos] = useState({ x: 50, y: 40 }) // percents
  const [wiggle, setWiggle] = useState(false)
  const [tapMsg, setTapMsg] = useState(null)
  const [flyingNums, setFlyingNums] = useState([])
  const [catches, setCatches] = useState(0)
  const [popping, setPopping] = useState(false)
  const moveTimer = useRef(null)

  useEffect(() => {
    scheduleMove()
    return () => clearTimeout(moveTimer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (catches >= 3) {
      // explosion animation then transition
      setTimeout(() => {
        onWin()
      }, 900)
    }
  }, [catches, onWin])

  function scheduleMove() {
    const delay = 1000 + Math.random() * 500 // 1 - 1.5s
    moveTimer.current = setTimeout(() => {
      moveToRandom()
      scheduleMove()
    }, delay)
  }

  function moveToRandom() {
    const nx = 10 + Math.random() * 80
    const ny = 18 + Math.random() * 70
    setPos({ x: nx, y: ny })
  }

  function handleContainerClick(e) {
    // If clicked the heart element, ignore here (heart's click handles it)
    if (e.target.closest('.heart')) return

    setWiggle(true)
    const msgs = [
      'Almost got it 😝',
      "It's playing hard to get 🙈",
      'So close 💗',
      'Try again 😌',
      "It's a little shy…"
    ]
    const chosen = msgs[Math.floor(Math.random() * msgs.length)]

    // compute coordinates relative to play area
    const area = playAreaRef.current
    if (area) {
      const rect = area.getBoundingClientRect()
      const left = Math.max(8, Math.min(rect.width - 8, e.clientX - rect.left))
      const top = Math.max(8, Math.min(rect.height - 8, e.clientY - rect.top))
      const key = Date.now()
      setTapMsg({ text: chosen, left, top, key })
      // clear after ~800ms
      setTimeout(() => setTapMsg(null), 800)
    }

    setTimeout(() => setWiggle(false), 700)
  }

  function handleHeartClick(e) {
    e.stopPropagation()
    setPopping(true)

    const heartRect = heartRef.current?.getBoundingClientRect()
    const hudRect = hudRef.current?.getBoundingClientRect()
    if (heartRect && hudRect) {
      const startX = heartRect.left + heartRect.width / 2
      const startY = heartRect.top + heartRect.height / 2
      const targetX = hudRect.left + hudRect.width / 2
      const targetY = hudRect.top + hudRect.height / 2

      const id = Date.now() + Math.floor(Math.random() * 1000)
      const value = catches + 1
      setFlyingNums(f => [...f, { id, value, left: startX, top: startY, dx: targetX - startX, dy: targetY - startY, active: false }])

      // trigger move on next frame
      requestAnimationFrame(() => {
        setFlyingNums(f => f.map(it => (it.id === id ? { ...it, active: true } : it)))
      })

      const ANIM = 700
      setTimeout(() => {
        setFlyingNums(f => f.filter(it => it.id !== id))
        setCatches(c => c + 1)
      }, ANIM)
    } else {
      setCatches(c => c + 1)
    }

    setTimeout(() => setPopping(false), 600)
  }

  const heartStyle = {
    left: `${pos.x}%`,
    top: `${pos.y}%`
  }

  return (
    <div
      className={`screen game-screen`}
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="top-text">My heart is a little shy… can you catch it? 💗</div>

      <div className="play-area" ref={playAreaRef}>
        <div
          className={`heart ${wiggle ? 'wiggle' : ''} ${popping ? 'pop' : ''} ${
            catches >= 3 ? 'explode' : ''
          }`}
          ref={heartRef}
          style={heartStyle}
          onClick={handleHeartClick}
        >
          {popping && <span className="catch-glow" />}
          <svg viewBox="0 0 24 24" width="64" height="64" aria-hidden>
            <path
              fill="#ff6b9a"
              d="M12 21s-7.5-4.6-9.3-7.2C-0.1 8.9 4.6 4 8.7 6.3 10.6 7.4 12 9 12 9s1.4-1.6 3.3-2.7C19.4 4 24.1 8.9 21.3 13.8 19.5 16.4 12 21 12 21z"
            />
          </svg>
        </div>
        {tapMsg && (
          <div
            className="tap-msg"
            key={tapMsg.key}
            style={{ left: tapMsg.left + 'px', top: tapMsg.top + 'px' }}
            aria-hidden
          >
            {tapMsg.text}
          </div>
        )}
      </div>

      <div className="hud">
        <div className="catches" ref={hudRef}>Catches: {catches} / 3</div>
      </div>

      {flyingNums.map(fn => (
        <div
          key={fn.id}
          className={`flying-num ${fn.active ? 'fly' : ''}`}
          style={{ left: fn.left + 'px', top: fn.top + 'px', transform: fn.active ? `translate(${fn.dx}px, ${fn.dy}px) scale(0.8)` : 'none' }}
        >
          +{fn.value}
        </div>
      ))}

    </div>
  )
}
