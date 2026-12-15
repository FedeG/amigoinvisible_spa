export default function ConfirmDialog({ name, onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Confirmación"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
        <div className="text-5xl" aria-hidden="true">
          🎄
        </div>
        <h2 className="mt-4 text-2xl font-bold text-emerald-900">¡Hola, {name}!</h2>
        <p className="mt-3 text-emerald-800">
          ¿Estás seguro/a de que quieres ver a quién te toca regalarle?
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-emerald-300 px-6 py-3 font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            No, cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-full bg-red-600 px-6 py-3 font-semibold text-white shadow-lg shadow-red-600/30 transition-colors hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            Sí, quiero ver
          </button>
        </div>
      </div>
    </div>
  )
}
