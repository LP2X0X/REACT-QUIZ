import styles from "./Button.module.css";

function Button({ children, types = [], onClick, selected, disabled = false }) {
  const classname = types.map((type) => styles[type]).join(" ");
  return (
    <button
      className={`${styles.button} ${classname} ${
        selected ? styles.selected : ""
      } `}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
