function Flashcard({ card, isFlipped, onFlip }) {
  return (
    <button
      className={`flashcard ${isFlipped ? 'is-flipped' : ''}`}
      type="button"
      onClick={onFlip}
      aria-label="Flip flashcard"
    >
      <span className="card-label">{isFlipped ? 'Spanish' : 'English'}</span>
      <span className="card-text">{isFlipped ? card.answer : card.question}</span>
      {isFlipped && (
        <span className="pronunciation">Pronounced: {card.pronunciation}</span>
      )}
    </button>
  );
}

export default Flashcard;
