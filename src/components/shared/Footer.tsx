import styles from "./Footer.module.css"

/**
 * Felles footer.
 */
export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
            <p>&copy; Filmklubben Rulletekst</p>
            </div>
        </footer>
    )
}