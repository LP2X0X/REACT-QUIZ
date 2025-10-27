import styles from "./Progress.module.css";
import { useQuiz } from "../contexts/QuizContext";

function Progress() {
  const { index, score, maxPoint, questions, questionCount } = useQuiz();

  return (
    <section className={styles.progress}>
      <progress
        max={questions.length}
        value={index + 1}
        className={styles.progressBar}
      />
      <p className={styles.countLabel}>
        Question <span className={styles.questionIndex}>{index + 1}</span> /{" "}
        {questionCount}
      </p>
      <p className={styles.pointLabel}>
        <span className={styles.point}>{score}</span> / {maxPoint}
      </p>
    </section>
  );
}

export default Progress;
