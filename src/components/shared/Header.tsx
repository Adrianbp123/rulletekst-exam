"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

/**
 * Viser felles header med navigasjon.
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContent}`}>
        <Link href="/" onClick={closeMenu} className={styles.logo}>
          Rulletekst
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
          aria-label={isMenuOpen ? "Lukk meny" : "Åpne meny"}
          className={styles.menuButton}
        >
          <span className={styles.hamburgerLine} aria-hidden="true"></span>
          <span className={styles.hamburgerLine} aria-hidden="true"></span>
          <span className={styles.hamburgerLine} aria-hidden="true"></span>
        </button>

        <nav
          id="main-nav"
          aria-label="Hovedmeny"
          className={`${styles.nav} ${isMenuOpen ? styles.open : ""}`}
        >
          <ul>
            <li>
              <Link
                href="/"
                onClick={closeMenu}
                className={pathname === "/" ? styles.active : ""}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Forside
              </Link>
            </li>
            <li>
              <Link
                href="/articles"
                onClick={closeMenu}
                className={
                  pathname.startsWith("/articles") ? styles.active : ""
                }
                aria-current={pathname === "/articles" ? "page" : undefined}
              >
                Artikler
              </Link>
            </li>
            <li>
              <Link
                href="/reviews"
                onClick={closeMenu}
                className={pathname.startsWith("/reviews") ? styles.active : ""}
                aria-current={pathname === "/reviews" ? "page" : undefined}
              >
                Filmanmeldelser
              </Link>
            </li>
            <li>
              <Link
                href="/events"
                onClick={closeMenu}
                className={pathname.startsWith("/events") ? styles.active : ""}
                aria-current={pathname === "/events" ? "page" : undefined}
              >
                Filmkvelder
              </Link>
            </li>
          </ul>
        </nav>

        {isMenuOpen && (
          <div
            className={styles.overlay}
            onClick={closeMenu}
            aria-hidden="true"
          ></div>
        )}
      </div>
    </header>
  );
}
