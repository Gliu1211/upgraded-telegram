import { useState } from 'react';
import './App.css';
import Flashcard from './Flashcard';
import GuessForm from './GuessForm';

const cards = [
  {
    question: 'Hello',
    answer: 'Hola',
    pronunciation: 'OH-lah',
    category: 'Greetings',
  },
  {
    question: 'Good morning',
    answer: 'Buenos dias',
    pronunciation: 'BWAY-nohs DEE-ahs',
    category: 'Greetings',
  },
  {
    question: 'Thank you',
    answer: 'Gracias',
    pronunciation: 'GRAH-see-ahs',
    category: 'Polite phrases',
  },
  {
    question: 'Please',
    answer: 'Por favor',
    pronunciation: 'por fah-VOR',
    category: 'Polite phrases',
  },
  {
    question: 'Water',
    answer: 'Agua',
    pronunciation: 'AH-gwah',
    category: 'Everyday nouns',
  },
  {
    question: 'Where is the bathroom?',
    answer: 'Donde esta el bano?',
    pronunciation: 'DON-day es-TAH el BAH-nyoh',
    category: 'Travel',
  },
  {
    question: 'I would like coffee',
    answer: 'Quisiera cafe',
    pronunciation: 'kee-see-EH-rah kah-FEH',
    category: 'Food and drink',
  },
  {
    question: 'How much does it cost?',
    answer: 'Cuanto cuesta?',
    pronunciation: 'KWAN-toh KWES-tah',
    category: 'Travel',
  },
  {
    question: 'See you later',
    answer: 'Hasta luego',
    pronunciation: 'AHS-tah LWAY-goh',
    category: 'Greetings',
  },
  {
    question: 'I do not understand',
    answer: 'No entiendo',
    pronunciation: 'noh en-tee-EN-doh',
    category: 'Helpful phrases',
  },
];

const normalizeAnswer = (answer) => {
  return answer
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

const getEditDistance = (firstWord, secondWord) => {
  const distances = Array.from({ length: firstWord.length + 1 }, () =>
    Array(secondWord.length + 1).fill(0)
  );

  for (let i = 0; i <= firstWord.length; i += 1) {
    distances[i][0] = i;
  }

  for (let j = 0; j <= secondWord.length; j += 1) {
    distances[0][j] = j;
  }

  for (let i = 1; i <= firstWord.length; i += 1) {
    for (let j = 1; j <= secondWord.length; j += 1) {
      const cost = firstWord[i - 1] === secondWord[j - 1] ? 0 : 1;

      distances[i][j] = Math.min(
        distances[i - 1][j] + 1,
        distances[i][j - 1] + 1,
        distances[i - 1][j - 1] + cost
      );
    }
  }

  return distances[firstWord.length][secondWord.length];
};

const isCorrectGuess = (guess, answer) => {
  const normalizedGuess = normalizeAnswer(guess);
  const normalizedAnswer = normalizeAnswer(answer);

  if (!normalizedGuess) {
    return false;
  }

  return (
    normalizedGuess === normalizedAnswer ||
    getEditDistance(normalizedGuess, normalizedAnswer) <= 2
  );
};

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState(null);
  const currentCard = cards[currentIndex];
  const isFirstCard = currentIndex === 0;
  const isLastCard = currentIndex === cards.length - 1;

  const resetPracticeState = () => {
    setIsFlipped(false);
    setGuess('');
    setFeedback(null);
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const submitGuess = (event) => {
    event.preventDefault();
    setFeedback(isCorrectGuess(guess, currentCard.answer) ? 'correct' : 'wrong');
  };

  const showPreviousCard = () => {
    if (isFirstCard) {
      return;
    }

    setCurrentIndex(currentIndex - 1);
    resetPracticeState();
  };

  const showNextCard = () => {
    if (isLastCard) {
      return;
    }

    setCurrentIndex(currentIndex + 1);
    resetPracticeState();
  };

  return (
    <main className="App">
      <section className="deck-intro">
        <p className="eyebrow">Language learner flashcards</p>
        <h1>Spanish Travel Phrases</h1>
        <p className="description">
          Practice useful Spanish words and phrases for greetings, travel, food,
          and everyday conversations. Flip each card to reveal the translation
          and pronunciation clue.
        </p>
        <div className="deck-stats">
          <span>{cards.length} cards</span>
          <span>
            Card {currentIndex + 1} of {cards.length}
          </span>
          <span>{currentCard.category}</span>
        </div>
      </section>

      <section className="study-area" aria-label="Flashcard study area">
        <Flashcard card={currentCard} isFlipped={isFlipped} onFlip={flipCard} />
        <GuessForm
          guess={guess}
          feedback={feedback}
          onGuessChange={setGuess}
          onSubmit={submitGuess}
        />
        <div className="card-controls" aria-label="Card navigation">
          <button
            className="nav-button"
            type="button"
            onClick={showPreviousCard}
            disabled={isFirstCard}
          >
            Previous
          </button>
          <button
            className="nav-button"
            type="button"
            onClick={showNextCard}
            disabled={isLastCard}
          >
            Next
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
