import styles from "./Question.module.css";
import { useQuiz } from "../contexts/QuizContext";
import Options from "./Options";

function Question() {
  const { index, questions } = useQuiz();
  const question = questions.at(index);

  return (
    <section className={styles.questionSection}>
      <p className={styles.question}>{question?.question}</p>
      <Options question={question} />
    </section>
  );
}

export default Question;
