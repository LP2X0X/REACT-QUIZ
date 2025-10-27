import { useQuiz } from "../contexts/QuizContext";
import Button from "./Button";
import styles from "./FinishScreen.module.css";

function FinishScreen() {
  const { score, maxPoint, highscore, dispatch } = useQuiz();

  const percentage = Math.ceil((score / maxPoint) * 100);
  const newHighscore = score > highscore ? score : highscore;
  let emoji;
  if (percentage === 100) emoji = "🥇";
  if (percentage >= 80 && percentage < 100) emoji = "🎉";
  if (percentage >= 50 && percentage < 80) emoji = "🙃";
  if (percentage >= 0 && percentage < 50) emoji = "🤨";
  if (percentage === 0) emoji = "🤦‍♂️";

  return (
    <section className={styles.finishScreen}>
      <p className={styles.scoreBanner}>
        <span>{emoji}</span> You scored{" "}
        <span className={styles.score}>{score}</span> out of {maxPoint} points (
        {percentage}%)
      </p>
      <p className={styles.highscore}>
        ({`Highscore: ${newHighscore} points`})
      </p>
      <Button
        onClick={() =>
          dispatch({
            type: "restart",
            payload: { highscore: newHighscore },
          })
        }
      >
        Restart quiz
      </Button>
    </section>
  );
}

export default FinishScreen;
