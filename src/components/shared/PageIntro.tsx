import styles from "./PageIntro.module.css"

type PageIntroProps = {
    title: string;
    description?: string;
};

/**
 * Viser en felles intro seksjon til nettsidens undersider.
 * 
 * @param props Overskrift og valgri beskrivelse.
 */

export default function PageIntro({ title, description }: PageIntroProps) {
    return (
        <div className={styles.intro}>
            <h1>{title}</h1>
            {description && <p>{description}</p>}
        </div>
    )
}