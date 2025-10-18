import styles from './Dish.module.scss'

function Dish({ img, title, dishInformation, price }) {

    return (
        <div className={styles.dish}>
            <img src={img} alt={img} />
            <div className={styles.dishText}>
                <div className={styles.dishTextMain}>
                    <h5>{title}</h5>
                    <span>{dishInformation}</span>
                </div>
                <div className={styles.line}></div>
                <div className={styles.price}>{price}</div>
            </div>
        </div>
    )

}
export default Dish