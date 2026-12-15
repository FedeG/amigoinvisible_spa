import { useState } from 'react'
import data from './data/assignments.json'
import ParticipantCard from './components/ParticipantCard.jsx'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import RevealDialog from './components/RevealDialog.jsx'
import CheatDialog from './components/CheatDialog.jsx'

// Deterministic decorative snowflakes; values are fixed so the screen is stable.
const SNOWFLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  size: `${8 + (i % 3) * 4}px`,
  duration: `${10 + (i % 5) * 4}s`,
  delay: `${(i * 7) % 12}s`,
}))

const STORAGE_KEY = 'amigo-invisible-revealed'

export default function App() {
  const { title, participants, assignments } = data
  // `participants` is an object mapping group -> members; flatten it for display.
  const participantList = Array.isArray(participants)
    ? participants
    : Object.values(participants).flat()
  const [stage, setStage] = useState(null)
  const [query, setQuery] = useState('')
  const [revealedName, setRevealedName] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  })

  const handleSelect = (name) => {
    if (revealedName && name !== revealedName) {
      setStage({ type: 'cheat', name })
      return
    }
    setStage({ type: 'confirm', name })
  }

  const handleConfirm = (name) => {
    try {
      localStorage.setItem(STORAGE_KEY, name)
    } catch {
      // storage unavailable; continue without persisting
    }
    setRevealedName(name)
    setStage({ type: 'reveal', giver: name, receiver: assignments[name] })
  }

  const normalizedQuery = query.trim().toLowerCase()
  const filteredParticipants = normalizedQuery
    ? participantList.filter((name) => name.toLowerCase().includes(normalizedQuery))
    : participantList

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-red-950">
      {/* Snowfall decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SNOWFLAKES.map((s) => (
          <span
            key={s.id}
            className="snowflake"
            style={{
              left: s.left,
              fontSize: s.size,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center px-4 py-10 sm:py-14">
        <header className="text-center">
          <div className="text-6xl sm:text-7xl" aria-hidden="true">
            🎄
          </div>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base text-emerald-100/90 sm:text-lg">
            Elige tu nombre para descubrir a quién tenes que regalarle
          </p>
        </header>

        <main className="mt-10 w-full">
          <div className="relative mx-auto max-w-md">
            <span
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-100/70"
              aria-hidden="true"
            >
              🔍
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar tu nombre…"
              aria-label="Buscar participante"
              className="w-full rounded-full border border-white/15 bg-white/10 py-3 pl-11 pr-4 text-white placeholder-emerald-100/50 backdrop-blur-sm focus:border-red-300/50 focus:outline-none focus:ring-2 focus:ring-red-300/60"
            />
          </div>

          {filteredParticipants.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
              {filteredParticipants.map((name) => (
                <ParticipantCard
                  key={name}
                  name={name}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-center text-emerald-100/80">
              No encontramos a nadie con ese nombre. 🤔
            </p>
          )}
        </main>

        <footer className="mt-12 text-center text-sm text-emerald-100/60">
          <p>🎅 ¡Feliz Navidad! 🎁</p>
        </footer>
      </div>

      {stage?.type === 'confirm' && (
        <ConfirmDialog
          name={stage.name}
          onConfirm={() => handleConfirm(stage.name)}
          onCancel={() => setStage(null)}
        />
      )}

      {stage?.type === 'reveal' && (
        <RevealDialog
          giver={stage.giver}
          receiver={stage.receiver}
          onClose={() => setStage(null)}
        />
      )}

      {stage?.type === 'cheat' && (
        <CheatDialog openedName={revealedName} onClose={() => setStage(null)} />
      )}
    </div>
  )
}
