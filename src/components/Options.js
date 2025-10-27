import { useQuiz } from "../contexts/QuizContext";
import Button from "./Button";
import Error from "./Error";
import styles from "./Options.module.css";

function Options({ question }) {
  const { answer, dispatch } = useQuiz();
  const hasAnswer = answer !== null;

  return (
    <div className={styles.options}>
      {question.options.length ? (
        question.options.map((option, index) => (
          <Button
            key={index}
            disabled={hasAnswer}
            types={
              hasAnswer
                ? index === question.correctOption
                  ? ["correct", "option"]
                  : ["wrong", "option"]
                : ["option"]
            }
            selected={index === answer}
            onClick={() => dispatch({ type: "answerSelected", payload: index })}
          >
            {option}
          </Button>
        ))
      ) : (
        <Error />
      )}
    </div>
  );
}

export default Options;
