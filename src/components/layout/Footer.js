import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p>&copy; {new Date().getFullYear()} DaFood!. HUNGRYYYYYYY</p>
                <div className={styles.links}>
                    <span>About Us</span>
                    <span>Add Your Restaurant</span>
                    <span>Privacy Policy</span>
                </div>
            </div>
        </footer>
    )
}