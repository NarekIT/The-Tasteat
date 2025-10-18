import styles from './PopularDishes.module.scss'

function PopularDishes({ id, img, title, price, text }) {
    return (
        <div key={id} className={styles.popularDishes}>
            <img src={img} alt="" />
            <div className={styles.titleAndPrice}>
                <h6>{title}</h6>
                <span>{price}</span>
            </div>
            <div className={styles.line}></div>
            <p>{text}</p>
        </div>
    )
}
export default PopularDishes    