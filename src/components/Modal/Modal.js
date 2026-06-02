import styles from "./Modal.module.css";

function Modal({
  isOpen,
  title,
  children,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>{title}</h2>

        {children}

        <button onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;