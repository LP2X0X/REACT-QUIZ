import styles from "./Error.module.css";

function Error() {
  return (
    <p className={styles.error}>
      There is something wrong <span>😑</span>
    </p>
  );
}

export default Error;
