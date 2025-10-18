import styles from './Slide.module.scss'

function Slide({ img, name, city, text }) {
    return (
        <div className={styles.slide}>
            <div className={styles.slideUser}>
                <img src={img} alt="" />
                <div className={styles.slideUserName}>
                    <h6>{name}</h6>
                    <span>{city}</span>
                </div>
            </div>
            <div className={styles.line}></div>
            <p>{text}</p>
        </div>
    )
}
export default Slide