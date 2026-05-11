import styles from './Button.module.css';
function Button({children,style}) {
    return (        
        <button className={styles.btn_base} style={style}>{children}</button>
     );
}

export default Button;