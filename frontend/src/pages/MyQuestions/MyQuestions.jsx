import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { questionService } from '../../services/question/question.service.js';
import styles from './MyQuestions.module.css';
import ui from '../../styles/pageStates.module.css';

export default function MyQuestions() {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await questionService.getQuestions({ mine: true });
        setQuestions(data);
      } catch (err) {
        setError(
          err?.response?.data?.message || err?.message || 'Failed to fetch questions.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  return (
    <div className={styles.myQuestions}>
      <div className={styles.toolbar}>
        <p className={styles.toolbar__count}>
          {!isLoading && !error && questions.length > 0
            ? `${questions.length} ${questions.length === 1 ? 'question' : 'questions'}`
            : ''}
        </p>
        <Link className={styles.toolbar__button} to='/questions/ask'>
          <Plus size={18} aria-hidden />
          New question
        </Link>
      </div>

      <section className={styles.contentCard}>
        {isLoading ? (
          <div className={`${ui.pageStates__message} ${ui['pageStates__message--loading']}`}>
            Loading your questions...
          </div>
        ) : error ? (
          <div className={`${ui.pageStates__message} ${ui['pageStates__message--error']}`}>
            {error}
          </div>
        ) : questions.length === 0 ? (
          <div className={`${ui.pageStates__message} ${ui['pageStates__message--empty']}`}>
            You have not asked a question yet.
          </div>
        ) : (
          <div>
            {questions.map(question => (
              <Link
                key={question.question_hash || question.questionId || question.id}
                to={`/questions/${question.questionHash || question.question_hash || question.questionId || question.id}`}
                className={styles.questionCard}
              >
                <h2 className={styles.questionCard__title}>{question.title}</h2>
                <p className={styles.questionCard__meta}>
                  {question.content?.slice(0, 140)}
                  {question.content?.length > 140 ? '…' : ''}
                </p>
                <div className={styles.questionCard__footer}>
                  <span>
                    {question.createdAt
                      ? new Date(question.createdAt).toLocaleDateString()
                      : 'Created by you'}
                  </span>
                  <span>
                        {question.answerCount ?? 0} {Number(question.answerCount) === 1 ? 'reply' : 'replies'}
                      </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
