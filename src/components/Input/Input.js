import styles from "./Input.module.css";

function Input({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
}) {
  return (
    <div>
      <label>{label}</label>

      <input
        className={styles.input}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}

export default Input;