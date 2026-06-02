import styles from "./Badge.module.css";

function Badge({ text, color = "green" }) {
  return (
    <span
      className={styles.badge}
      style={{ backgroundColor: color }}
    >
      {text}
    </span>
  );
}

export default Badge;