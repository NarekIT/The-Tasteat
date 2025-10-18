import styles from './OurOfferDishes.module.scss'

function OurOfferDishes({ img, discount, title, information, imgMain }) {
    return (
        <div className={`${styles.dishes} ${styles[title.replace(' ', '')]}`}>
            <div className={styles.dishesContent}>
                <div className={styles.dishesContentText}>
                    <img src={img} alt="" />
                    <div className={styles.dishesDiscount}>
                        <span>{discount}</span>
                    </div>
                    <h2>{title}</h2>
                    <p>{information}</p>
                </div>
                <div className={styles.dishesContentImg}>
                    <img src={imgMain} alt="" />
                </div>
            </div>
        </div>
    )
}
export default OurOfferDishes