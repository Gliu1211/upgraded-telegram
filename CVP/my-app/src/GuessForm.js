function GuessForm({ guess, feedback, onGuessChange, onSubmit }) {
  const feedbackMessage =
    feedback === 'correct'
      ? 'Correct! Nice work.'
      : 'Not quite. Try again or flip the card to study it.';

  return (
    <form className="guess-form" onSubmit={onSubmit}>
      <label htmlFor="answer-guess">Type the Spanish translation</label>
      <div className="guess-row">
        <input
          id="answer-guess"
          type="text"
          value={guess}
          onChange={(event) => onGuessChange(event.target.value)}
          placeholder="Enter your answer"
          autoComplete="off"
        />
        <button className="submit-button" type="submit">
          Submit
        </button>
      </div>
      {feedback && (
        <p className={`feedback ${feedback}`} role="status">
          {feedbackMessage}
        </p>
      )}
    </form>
  );
}

export default GuessForm;
