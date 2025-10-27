import styles from "./App.module.css";
import Error from "./Error";
import Header from "./Header";
import Main from "./Main";
import StartScreen from "./StartScreen";
import Question from "./Question";
import { useQuiz } from "../contexts/QuizContext";
import Loading from "./Loading";
import Footer from "./Footer";
import Progress from "./Progress";
import FinishScreen from "./FinishScreen";
import Button from "./Button";
import Timer from "./Timer";

function App() {
  const { answer, index, questionCount, status, dispatch } = useQuiz();
  console.log(index);
  console.log(questionCount);

  return (
    <div className={styles.app}>
      <Header />
      <Main>
        {status === "loading" && <Loading />}
        {status === "initialized" && <StartScreen />}
        {status === "start" && (
          <>
            <Progress />
            <Question />
            <Footer>
              <Timer />
              {answer !== null && index < questionCount - 1 && (
                <Button onClick={() => dispatch({ type: "nextQuestion" })}>
                  Next
                </Button>
              )}
              {answer !== null && index === questionCount - 1 && (
                <Button onClick={() => dispatch({ type: "finish" })}>
                  Finish
                </Button>
              )}
            </Footer>
          </>
        )}
        {status === "finish" && <FinishScreen />}
        {status === "error" && <Error />}
      </Main>
    </div>
  );
}

export default App;
