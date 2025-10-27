import { useQuiz } from "../contexts/QuizContext";
import Button from "./Button";
import Timer from "./Timer";
import styles from "./Footer.module.css";

function Footer({ children }) {
  const { answer, dispatch } = useQuiz();

  return <section className={styles.footer}>{children}</section>;
}

export default Footer;
