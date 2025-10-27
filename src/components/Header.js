import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.appHeader}>
      <img src="logo512.png" alt="React Logo" />
      <h1 className="">The React Quiz</h1>
    </header>
  );
}

export default Header;
