import type { Card } from '../../features/model/types'
import clsx from 'clsx'

interface Props {
  card: Card
  disabled: boolean
  onClick: (id: string) => void
}

export default function CardItem({ card, disabled, onClick }: Props) {
  const flipped = card.isFlipped || card.isMatched
  const isDisabled = disabled || card.isMatched || card.isFlipped

  return (
    <button
      type="button"
      onClick={() => onClick(card.id)}
      disabled={isDisabled}
      aria-label={`card-${card.id}`}
      className={clsx(
        'group relative cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-400/10 aspect-square w-full [perspective:1000px] rounded-xl',
        'focus:outline-none disabled:cursor-not-allowed disabled:hover:translate-y-0 focus-visible:ring-2 focus-visible:ring-indigo-400/80'
      )}
    >
      <div
        className={clsx(
          'relative h-full w-full rounded-xl transition-transform duration-500 [transform-style:preserve-3d]',
          flipped ? '[transform:rotateY(180deg)]' : ''
        )}
      >
        {/* Front (closed) */}
        <div
          className={clsx(
            'absolute inset-0 rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900',
            'flex items-center justify-center text-2xl font-bold text-slate-300 shadow-md',
            '[backface-visibility:hidden]'
          )}
        >
          ?
        </div>

        {/* Back (opened) */}
        <div
          className={clsx(
            'absolute inset-0 rounded-xl overflow-hidden border border-slate-600 bg-slate-950',
            'shadow-lg [transform:rotateY(180deg)] [backface-visibility:hidden]'
          )}
        >
          <img
            src={card.imageUrl}
            alt={`card-${card.imageId}`}
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>
      </div>
    </button>
  )
}
