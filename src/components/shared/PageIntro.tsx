import styles from "./PageIntro.module.css"
import type { LucideIcon } from "lucide-react";

type PageIntroProps = {
    title: string;
    description?: string;
    icon?: LucideIcon;
};

/**
 * Viser en felles intro seksjon med valgri beskrivelse og ikon til nettsidens undersider.
 * 
 * @param props Overskrift, valgri beskrivelse og ikon.
 */
export default function PageIntro({ title, description, icon: Icon }: PageIntroProps) {
    return (
        <div className={styles.intro}>
            <div className={styles.heading}>
                {Icon && (
                <Icon
                className={styles.icon}
                aria-hidden="true"
                />
    )}
    <h1>{title}</h1>
            </div>
            
            {description && <p>{description}</p>}
        </div>
    )
}