import { useState } from 'react';
import './App.css';
import Flashcard from './Flashcard';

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

const getRandomIndex = (currentIndex) => {
  if (cards.length === 1) {
    return 0;
  }

  let nextIndex = currentIndex;

  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * cards.length);
  }

  return nextIndex;
};

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const currentCard = cards[currentIndex];

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const showRandomCard = () => {
    setCurrentIndex(getRandomIndex(currentIndex));
    setIsFlipped(false);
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
          <span>{currentCard.category}</span>
        </div>
      </section>

      <section className="study-area" aria-label="Flashcard study area">
        <Flashcard card={currentCard} isFlipped={isFlipped} onFlip={flipCard} />
        <button className="next-button" type="button" onClick={showRandomCard}>
          Next random card
        </button>
      </section>
    </main>
  );
}

export default App;
