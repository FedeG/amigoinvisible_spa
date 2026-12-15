export default function RevealDialog({ giver, receiver, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Resultado"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
        <div className="text-5xl" aria-hidden="true">
          🎁
        </div>
        <p className="mt-4 text-lg text-emerald-700">¡Sorpresa, {giver}!</p>

        {receiver ? (
          <>
            <p className="mt-1 text-emerald-800">Te toca regalarle a:</p>
            <p className="reveal-pop mt-3 text-5xl font-black text-red-600 sm:text-6xl">
              {receiver}
            </p>
          </>
        ) : (
          <p className="mt-3 text-emerald-800">
            Hmm, no encontramos tu regalo. Avisa a quien organiza el sorteo.
          </p>
        )}

        <p className="mt-4 text-emerald-700">¡Feliz Navidad! 🎉</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-700/30 transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          Volver a la lista
        </button>
      </div>
    </div>
  )
}
