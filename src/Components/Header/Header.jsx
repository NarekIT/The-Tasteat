import styles from './Header.module.scss'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import ButtonMain from '../../Components/UI/ButtonMain/ButtonMain'

import logo from '../../assets/img/logo.svg'
import instagramIcon from '../../assets/img/instagramIcon.svg'
import facebookIcon from '../../assets/img/facebookIcon.svg'
import twitterIcon from '../../assets/img/twitterIcon.svg'
import pinterestIcon from '../../assets/img/pinterestIcon.svg'

function Header() {

    const [isOpen, setIsOpen] = useState(false);
    function toggleMenu() {
        setIsOpen(!isOpen)
    }
    return (
        <header>
            <div className={styles.headerContent}>
                <div className="container">
                    <div className={styles.headerLogoPart}>
                        <ButtonMain text={"Call - 123 456 789"} />
                        <div className={styles.logo}>
                            <button className={styles.logoButton}>
                                <Link className={styles.navLink} to='/'> <img src={logo} alt="logo" /></Link>
                            </button>
                        </div>
                        <ButtonMain className={styles.reservation} text={"Reservation"} />
                    </div>
                </div>
                <div className={styles.straightԼine}></div>
                <div className="container">
                    <div className={styles.navbar}>
                        <button className={styles.hamburger} onClick={toggleMenu}>☰</button>
                        <div className={isOpen ? styles.menu : styles.menuClosed}>
                            <nav>
                                <Link className={styles.navLink} to='/'>Home</Link>
                                <Link className={styles.navLink} to='/About Us'>About Us</Link>
                                <Link className={styles.navLink} to='/Our Menu'>Our Menu</Link>
                                <Link className={styles.navLink} to='/Pages'>Pages</Link>
                                <Link className={styles.navLink} to='/Blog'>Blog</Link>
                                <Link className={styles.navLink} to='/Contact Us'>Contact Us</Link>
                            </nav>
                        </div>
                        <div className={isOpen ? styles.icon : styles.iconClosed}>
                            <button><img src={instagramIcon} alt="instagramIcon" /></button>
                            <button><img src={facebookIcon} alt="facebookIcon" /></button>
                            <button><img src={twitterIcon} alt="twitterIcon" /></button>
                            <button><img src={pinterestIcon} alt="pinterestIcon" /></button>
                        </div>
                    </div>
                </div>
                <div className={styles.dottedLine}></div>
            </div>
        </header >
    )
}
export default Header