import { createContext, useContext, useReducer, useEffect } from "react";

const QuizContext = createContext();

const URL = "http://localhost:8000/questions";

const initialState = {
  status: "initial",
  questions: [],
  index: 0,
  answer: null,
  score: 0,
  highscore: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, status: "loading" };
    case "initialized":
      return { ...state, status: "initialized", questions: action.payload };
    case "start":
      return { ...state, status: "start", index: 0 };
    case "answerSelected":
      const currentIndex = state.index;
      const question = state.questions.at(currentIndex);
      return {
        ...state,
        answer: action.payload,
        score:
          state.score +
          (action.payload === question.correctOption
            ? Number(question.points)
            : 0),
      };
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "restart":
      return {
        ...initialState,
        questions: state.questions,
        status: "initialized",
        highscore: action.payload.highscore,
      };
    case "finish":
      return {
        ...state,
        status: "finish",
        highscore:
          state.score > state.highscore ? state.score : state.highscore,
      };
    case "error":
      return { ...state, status: "error" };
    default:
      throw new Error("Unknown action type!");
  }
}

function QuizProvider({ children }) {
  const [{ status, index, score, highscore, questions, answer }, dispatch] =
    useReducer(reducer, initialState);

  const questionCount = questions.length;
  const maxPoint = questions.reduce((sum, cur) => sum + cur.points, 0);

  useEffect(function () {
    async function fetchData() {
      try {
        dispatch({ type: "loading" });
        const res = await fetch(URL);
        if (!res.ok) {
          throw new Error("There is something wrong when getting data!");
        }
        const data = await res.json();
        dispatch({ type: "initialized", payload: data });
      } catch (err) {
        dispatch({ type: "error" });
      }
    }

    fetchData();
  }, []);

  return (
    <QuizContext.Provider
      value={{
        status,
        index,
        questions,
        score,
        highscore,
        answer,
        questionCount,
        maxPoint,
        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("QuizContext was used outside of the QuizProvider!");
  }

  return context;
}

export { QuizProvider, useQuiz };
