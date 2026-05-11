import styles from './Button.module.css';

function CustomButton({ children, style, ...rest }) {
  return (
    <button className={styles.btn_base} style={style} {...rest}>
      {children}
    </button>
  );
}

export default CustomButton;