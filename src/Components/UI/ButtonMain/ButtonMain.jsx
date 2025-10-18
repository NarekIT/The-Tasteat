import styles from './ButtonMain.module.scss'

function ButtonMain({ text, className = "" }) {
    return (
        <button className={`${styles.buttonMain} ${className}`}>{text}</button>
    )
}
export default ButtonMain;