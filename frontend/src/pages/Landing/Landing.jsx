/**
 * @file Landing.jsx
 * @description Public front page (`/`). Uses the same tokens as the app shell
 *   (lilac, ink, one red dot). No data fetching.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import BrandMark from '../../components/Brand/BrandMark.jsx';
import DotBubble from '../../components/Brand/DotBubble.jsx';
import styles from './Landing.module.css';

/** "How it works" steps. Each row opens to show its quick guide. */
const HOW_IT_WORKS_STEPS = [
  {
    title: 'Ask with context',
    text: 'Say what you see, what you expected and what you tried.',
    guide:
      'Lead with a title that names the symptom and the stack, like "React 19: state resets after navigation". Then add your environment, the steps to reproduce it, the exact error and a short piece of code. The AI Draft Coach can suggest changes before you post, and you choose what to keep.',
  },
  {
    title: 'Get answers',
    text: 'Replies stay in one thread, with formatted text and code.',
    guide:
      'Upvote the answers that helped. It raises the author’s trust score and shows the next reader what worked. Before you post an answer of your own, you can check how well it fits the question. Spam and off-topic replies are held for a moderator.',
  },
  {
    title: 'Search two ways',
    text: 'Look for exact words, or for questions that mean the same thing.',
    guide:
      'Keyword search filters the feed by the words you type. AI Search finds questions by meaning, which helps when you don’t know the right term yet, and writes a short answer next to the matches. Every question page also lists similar questions.',
  },
  {
    title: 'Keep your trail',
    text: 'Your questions stay together, and good answers earn trust.',
    guide:
      'Your topics lists every thread you started. As people upvote your answers you earn a trust score and badges, and a place on the monthly and all-time leaderboards.',
  },
];

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [openStep, setOpenStep] = useState(null);

  return (
    <div className={styles.landing}>
      <header className={styles.landing__header}>
        <button
          type='button'
          className={styles.landing__brand}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label='AI Powered Discussion Forum, back to top'
        >
          <BrandMark size={34} />
          <span>AI Powered Discussion Forum</span>
        </button>

        <nav className={styles.landing__nav} aria-label='Main'>
          <button
            type='button'
            className={`${styles.landing__navLink} ${styles['landing__navLink--wide']}`}
            onClick={() => scrollToId('how-it-works')}
          >
            How it works
          </button>
          <button
            type='button'
            className={`${styles.landing__navLink} ${styles['landing__navLink--wide']}`}
            onClick={() => scrollToId('course-rag')}
          >
            Your documents
          </button>
          {!isAuthenticated && (
            <button
              type='button'
              className={styles.landing__navLink}
              onClick={() => navigate('/auth')}
            >
              Sign in
            </button>
          )}
        </nav>
      </header>

      <main>
        <section className={styles.landing__hero}>
          <div>
            <h1 className={styles.landing__title}>
              A calm place for technical Q&A
            </h1>
            <p className={styles.landing__lead}>
              Ask a question, get answers from people, and search every thread
              by word or by meaning.
            </p>
            <button
              type='button'
              className={styles.landing__button}
              onClick={() => navigate(isAuthenticated ? '/dashboard' : '/auth')}
            >
              {isAuthenticated ? 'Open the forum' : 'Get started'}
              <ArrowRight size={18} aria-hidden />
            </button>
          </div>
          <DotBubble className={styles.landing__heroDots} />
        </section>

        <section
          className={styles.landing__process}
          id='how-it-works'
          aria-labelledby='how-heading'
        >
          <div className={styles.landing__processInner}>
            <h2 className={styles.landing__sectionTitle} id='how-heading'>
              How it works
            </h2>
            <ul className={styles.landing__steps}>
              {HOW_IT_WORKS_STEPS.map((step, i) => {
                const isOpen = openStep === i;
                return (
                  <li key={step.title} className={styles.landing__step}>
                    <h3>
                      <button
                        type='button'
                        className={styles.landing__stepButton}
                        aria-expanded={isOpen}
                        aria-controls={`step-guide-${i}`}
                        onClick={() => setOpenStep(isOpen ? null : i)}
                      >
                        <span className={styles.landing__stepTitle}>{step.title}</span>
                        <span className={styles.landing__stepText}>{step.text}</span>
                        <Plus size={22} className={styles.landing__stepIcon} aria-hidden />
                      </button>
                    </h3>
                    <p
                      id={`step-guide-${i}`}
                      className={styles.landing__stepGuide}
                      hidden={!isOpen}
                    >
                      {step.guide}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section
          className={styles.landing__documents}
          id='course-rag'
          aria-labelledby='rag-heading'
        >
          <div className={styles.landing__documentsInner}>
            <div>
              <h2 className={styles.landing__sectionTitle} id='rag-heading'>
                Ask your own documents
              </h2>
              <p className={styles.landing__documentsText}>
                Upload a course PDF to your private library and ask it a
                question. The answer comes only from that file, and points to
                the passages it used.
              </p>
              <p className={styles.landing__documentsNote}>
                This is retrieval-augmented generation, or RAG: find the right
                passages first, then answer from them.
              </p>
            </div>
            <DocumentPicture />
          </div>
        </section>

        {!isAuthenticated && (
          <section className={styles.landing__cta}>
            <h2 className={styles.landing__sectionTitle}>Ready when you are</h2>
            <button
              type='button'
              className={styles.landing__button}
              onClick={() => navigate('/auth')}
            >
              Create a free account
              <ArrowRight size={18} aria-hidden />
            </button>
          </section>
        )}
      </main>

      <footer className={styles.landing__footer}>
        <p>© {new Date().getFullYear()} AI Powered Discussion Forum</p>
      </footer>
    </div>
  );
}

/** A page of dotted lines. One passage is lit, and leads to the answer. */
function DocumentPicture() {
  const widths = [15, 17, 12, 16, 17, 9, 17, 14, 16, 11];
  const lit = 4;
  return (
    <svg
      className={styles.landing__picture}
      viewBox='0 0 440 300'
      role='img'
      aria-label='A page of text with one passage marked, leading to an answer that cites it'
    >
      <rect x='4' y='4' width='216' height='292' rx='14' className={styles.landing__pictureSheet} />
      {widths.map((count, row) =>
        Array.from({ length: count }, (_, i) => (
          <circle
            key={`${row}-${i}`}
            cx={28 + i * 10}
            cy={36 + row * 25}
            r={row === lit ? 4 : 2.8}
            className={row === lit ? styles.landing__pictureLit : styles.landing__pictureDot}
          />
        )),
      )}
      <path d='M206 136H262' className={styles.landing__pictureLine} />
      <path
        d='M280 84h132a18 18 0 0 1 18 18v68a18 18 0 0 1-18 18H318l-26 24v-24h-12a18 18 0 0 1-18-18v-68a18 18 0 0 1 18-18z'
        className={styles.landing__pictureBubble}
      />
      {[12, 13, 7].map((count, row) =>
        Array.from({ length: count }, (_, i) => (
          <circle
            key={`a-${row}-${i}`}
            cx={284 + i * 10}
            cy={112 + row * 24}
            r='2.8'
            className={styles.landing__pictureAnswer}
          />
        )),
      )}
      <circle cx='366' cy='160' r='5.5' className={styles.landing__pictureLit} />
    </svg>
  );
}
