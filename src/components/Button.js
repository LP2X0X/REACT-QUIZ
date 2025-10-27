import styles from "./Button.module.css";

function Button({
  children,
  modifiers = [],
  onClick,
  selected,
  disabled = false,
}) {
  const classname = modifiers.map((type) => styles[type]).join(" ");
  return (
    <button
      className={`${styles.button} ${classname}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
