import styles from './Footer.module.scss'
import { Link } from 'react-router-dom';
import ButtonMain from '../../Components/UI/ButtonMain/ButtonMain'
import logo from '../../assets/img/logo.svg'
import instagramIcon from '../../assets/img/instagramIcon.svg'
import facebookIcon from '../../assets/img/facebookIcon.svg'
import twitterIcon from '../../assets/img/twitterIcon.svg'
import pinterestIcon from '../../assets/img/pinterestIcon.svg'
function Footer() {
    return (
        <footer>
            <div className="container">
                <div className={styles.footerContent}>
                    <div className={styles.footerLogo}>
                        <a href="">#TheTastEat</a>
                        <Link className={styles.navLink} to='/'><img src={logo} alt="logo" /></Link>
                        <div className={styles.footerIcon}>
                            <img src={instagramIcon} alt="instagramIcon" />
                            <img src={facebookIcon} alt="facebookIcon" />
                            <img src={twitterIcon} alt="twitterIcon" />
                            <img src={pinterestIcon} alt="pinterestIcon" />
                        </div>
                    </div>
                    <div className={styles.mainTextFooter}>
                        <p>Join our mailing list for updates, Get news & offers events.</p>
                    </div>
                    <div className={styles.contcat}>
                        <div className={styles.contactInformationOne}>
                            <div className={styles.contactSpan}>
                                <span>Contact</span>
                            </div>
                            <p>5 Rue Dalou, 75015 Paris</p>
                            <span className={styles.number}>+123 456 789</span>
                            <span className={styles.mail}>josefin@mail.com</span>
                        </div>
                        <div className={styles.contactInformationTwo}>
                            <form action="">
                                <input type="email" placeholder='Email' />
                                <button>Subscribe</button>
                            </form>
                        </div>
                        <div className={styles.contactInformationThree}>
                            <div className={styles.contactSpan}>
                                <span>Working Hours</span>
                            </div>
                            <p><span>Mon – Fri:</span>7.00am – 6.00pm</p>
                            <p><span>Sat:</span>7.00am – 6.00pm</p>
                            <p><span>Sun:</span>8.00am – 6.00pm</p>
                        </div>

                    </div>
                </div>
            </div>
            <div className={styles.footerLastPart}>
                <div className="container">
                    <div className={styles.footerLastPartContent}>
                        <p>© Copyright - TastEat | Designed by <span>VictorFlow</span>- Powered by <span>Webflow</span></p>
                        <div className={styles.footerLinks}>
                            <Link className={styles.FooterLink} to='/'>Styleguide</Link>
                            <Link className={styles.FooterLink} to='/'>Licenses</Link>
                            <Link className={styles.FooterLink} to='/'>Protected</Link>
                            <Link className={styles.FooterLink} to='/'>Not Found</Link>
                        </div>
                    </div>
                </div>
            </div>

        </footer>
    )
}
export default Footer