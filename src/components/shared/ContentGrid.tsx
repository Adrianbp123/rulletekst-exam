import type { ReactNode } from "react";
import styles from "./ContentGrid.module.css"

type ContentGridProps = {
    children: ReactNode;
    variant?: "default" | "reviews";
};

/**
 * Viser innhold i en gjenbrukbar grid.
 * 
 * @param props.children Innholdet som skal vises i gridden.
 * @param props.variant Valgri layoutvariant for gridden.
 * @returns JSX for gridden.
 */
export default function ContentGrid({ 
    children,
    variant = "default",

}: ContentGridProps) {
    return (
        <div className={`${styles.grid} ${variant === "reviews" ?
            styles.reviews : ""}`}>

            {children}
        </div>
    
    );
}