import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <header className={styles.navbar}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}><span className={styles.logoText}>DaFood!</span></Link>

                <div className={styles.searchBar}>
                    <input
                        type="text" placeholder="Search for restaurants,cuisines,dishes..."
                        className={styles.input} />
                </div>

                <nav className={styles.navLinks}>
                    <button className={styles.signInBtn}>Sign In</button>
                    <div className={styles.cartIcon}>
                        Cart<span className={styles.cartCount}>0</span>
                    </div>
                </nav>
            </div>
        </header>
    );
}