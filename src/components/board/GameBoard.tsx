import CardItem from './CardItem';

type CardView = {
  id: string;
  value: string;
  isFaceUp: boolean;
  isMatched: boolean;
};

type Props = {
  cards: CardView[];
  disabled?: boolean;
  onCardClick: (id: string) => void;
};

export default function GameBoard({ cards, disabled = false, onCardClick }: Props) {
  return (
    <section className="relative w-full">
      <div
        className="
          mx-auto w-full
          max-w-[300px] sm:max-w-[360px] md:max-w-[460px] lg:max-w-[520px]
          grid grid-cols-4 gap-2 sm:gap-2.5 md:gap-3
        "
      >
        {cards.map((card) => (
          <CardItem
            key={card.id}
            card={card}
            disabled={disabled}
            onClick={onCardClick}
          />
        ))}
      </div>
    </section>
  );
}
