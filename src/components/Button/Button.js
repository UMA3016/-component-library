import styles from "./Button.module.css";

function Button({
  variant = "primary",
  size = "medium",
  disabled = false,
  onClick,
  children,
}) {
  return (
    <button
      className={`${styles.btn} ${styles[variant]} ${styles[size]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;