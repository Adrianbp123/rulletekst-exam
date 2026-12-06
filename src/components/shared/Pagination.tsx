import Link from "next/link";
import styles from "./Pagination.module.css"

type PaginationProps = {
    page: number;
    hasNext: boolean;
    hasPrevious: boolean;
    basePath: string;
}


/**
 * Viser navigasjon mellom sider med innhold.
 * 
 * @param props Egenskaper for paginering.
 * @return JSX med lenker til forrige og neste side.
 */
export default function Pagination({
    page,
    hasNext,
    hasPrevious,
    basePath,
}: PaginationProps) {
    function getPageUrl(pageNumber: number) {
        const params = new URLSearchParams();

        params.set("page", String(pageNumber));

        return `${basePath}?${params.toString()}`;
    }

    return (
        <nav className={styles.pagination} aria-label="Sidenavigasjon">
            {hasPrevious && (
                <Link className={styles.pageLink} href={getPageUrl(page -1)}>
                Forrige
                </Link>
            )}

            <span className={styles.pageNumber}>Side {page}</span>

            {hasNext && (
                <Link className={styles.pageLink} href={getPageUrl(page + 1)}>
                    Neste
                </Link>
            )}

        </nav>
    );
}