export default function CheatDialog({ openedName, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Aviso"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
        <div className="text-5xl" aria-hidden="true">
          🕵️
        </div>
        <h2 className="mt-4 text-2xl font-bold text-emerald-900">¡Tramposo/a!</h2>
        <p className="mt-3 text-emerald-800">
          Ya viste a quién te toca regalarle. No puedes mirar el de los demás, ¡eso es trampa!
        </p>
        {openedName && (
          <p className="mt-3 text-emerald-700">
            Puedes volver a abrir el tuyo cuando quieras:{' '}
            <span className="font-semibold text-emerald-900">{openedName}</span>.
          </p>
        )}
        <p className="mt-3 text-emerald-700">
          Si tienes alguna duda, habla con{' '}
          <span className="font-semibold text-red-600">Fede</span>. 😉
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-700/30 transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          Entendido
        </button>
      </div>
    </div>
  )
}
