import Link from "next/link";
import styles from "./not-found.module.css";

/**
 * Viser en 404-side dersom siden ikke finnes.
 * 
 * @returns JSX for 404-siden.
 */
export default function notFound() {
    return (
        <main className={styles.main}>
            <h1>404 - Siden finnes ikke</h1>
            <p>Vi fant dessverre ikke siden du leter etter.</p>
            <Link href="/">Tilbake til forsiden</Link>
        </main>
    );
}