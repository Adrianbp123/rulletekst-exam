import Link from "next/link";

/**
 * Felles header.
 */
export default function Header() {
    return (
        <header>
            <Link href="/">Rulletekst</Link>

            <nav aria-label="Hovedmeny">
                <ul>
                    <li>
                        <Link href="/">Forside</Link>
                    </li>
                    <li>
                        <Link href="/articles">Artikler</Link>
                    </li>
                    <li>
                        <Link href="/reviews">Filmanmeldelser</Link>
                    </li>
                    <li>
                        <Link href="/events">Filmkvelder</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}