import { useQuiz } from "../contexts/QuizContext";
import { useKey } from "../hooks/useKey";
import Button from "./Button";
import styles from "./NextButton.module.css";

function NextButton() {
  const { dispatch } = useQuiz();

  function handleNext() {
    dispatch({ type: "nextQuestion" });
  }

  function handleKeyDownNext(e) {
    if (e.code === "Space") {
      handleNext();
    }
  }

  useKey({ event: "keydown", callback: handleKeyDownNext });

  return <Button onClick={() => handleNext()}>Next</Button>;
}

export default NextButton;
