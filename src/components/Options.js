import { useQuiz } from "../contexts/QuizContext";
import Button from "./Button";
import Error from "./Error";
import styles from "./Options.module.css";
import { useKey } from "../hooks/useKey";

function Options({ question }) {
  const { answer, dispatch } = useQuiz();
  const hasAnswer = answer !== null;

  function handleAnswerByKey(e) {
    if (!hasAnswer) {
      if (e.key === "1") {
        dispatch({ type: "answerSelected", payload: 0 });
      } else if (e.key === "2") {
        dispatch({ type: "answerSelected", payload: 1 });
      } else if (e.key === "3") {
        dispatch({ type: "answerSelected", payload: 2 });
      } else if (e.key === "4") {
        dispatch({ type: "answerSelected", payload: 3 });
      }
    }
  }

  function specifyModifiers(index) {
    let types = ["option"];
    if (hasAnswer) {
      if (index === question.correctOption) {
        types.push("correct");
      } else {
        types.push("wrong");
      }
    }
    if (index === answer) {
      types.push("selected");
    }

    return types;
  }

  useKey({ event: "keydown", callback: handleAnswerByKey });

  return (
    <div className={styles.options}>
      {question.options.length ? (
        question.options.map((option, index) => (
          <Button
            key={index}
            disabled={hasAnswer}
            modifiers={specifyModifiers(index)}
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
