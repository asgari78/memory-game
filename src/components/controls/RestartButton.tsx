interface Props {
  onRestart: () => void
}
export default function RestartButton({ onRestart }: Props) {
  return (
    <button
      onClick={onRestart}
      className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-md transition
                 hover:bg-indigo-500 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
    >
      شروع دوباره
    </button>
  )
}
