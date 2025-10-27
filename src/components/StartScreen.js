import { useQuiz } from "../contexts/QuizContext";
import Button from "./Button";
import styles from "./StartScreen.module.css";

function StartScreen() {
  const { questions, dispatch } = useQuiz();

  function handleClick() {
    dispatch({ type: "start" });
  }

  return (
    <section className={styles.startScreen}>
      <h2 className={styles.startScreenHeader}>Welcome to The React Quiz!</h2>
      <h3 className={styles.startScreenSubHeader}>
        {questions.length} questions to test your React mastery
      </h3>
      <Button onClick={handleClick}>Let's start!</Button>
    </section>
  );
}

export default StartScreen;
