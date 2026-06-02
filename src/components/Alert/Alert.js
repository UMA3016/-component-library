import styles from "./Alert.module.css";

function Alert({ type = "success", message, onClose }) {
  return (
    <div className={`${styles.alert} ${styles[type]}`}>
      <span>{message}</span>

      <button onClick={onClose}>X</button>
    </div>
  );
}

export default Alert;