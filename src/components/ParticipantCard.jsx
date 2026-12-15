export default function ParticipantCard({ name, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(name)}
      className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-300/40 hover:bg-white/20 hover:shadow-lg hover:shadow-red-950/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 active:scale-95"
    >
      <span className="text-3xl" aria-hidden="true">
        🎁
      </span>
      <span className="text-lg font-semibold tracking-wide text-white">{name}</span>
    </button>
  )
}
