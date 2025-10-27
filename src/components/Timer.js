import styles from "./Timer.module.css";
import { useEffect, useState } from "react";
import { useQuiz } from "../contexts/QuizContext";

const SEC_PER_QUESTION = 30;
const SEC_PER_MINUTE = 60;

function Timer({ setTimeUp }) {
  const { questionCount, dispatch } = useQuiz();
  const [time, setTime] = useState(questionCount * SEC_PER_QUESTION);
  const mins = Math.floor(time / SEC_PER_MINUTE);
  const secs = time % SEC_PER_MINUTE;

  useEffect(
    function () {
      const id = setInterval(() => {
        setTime((t) => {
          if (t === 1) {
            dispatch({ type: "finish" });
            clearInterval(id);
            return;
          }
          return t - 1;
        });
      }, 1000);

      return () => clearInterval(id);
    },
    [dispatch]
  );
  return (
    <div className={styles.timer}>
      {mins < 10 ? "0" + mins : mins}:{secs < 10 ? "0" + secs : secs}
    </div>
  );
}

export default Timer;
