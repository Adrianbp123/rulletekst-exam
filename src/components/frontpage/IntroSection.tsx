import type { IntroBlockType } from "@/payload-types";
import Image from "next/image";
import styles from "./IntroSection.module.css"

type IntroSectionProps = {
    block: IntroBlockType;
};

/**
 * Viser en introduksjon til filmklubben med label, overskrift,
 * beskrivelse og valgfritt bilde.
 * 
 * @param block Data fra introblokken i Payload.
 */
export default function IntroSection({ block }: IntroSectionProps) {
    const { label, title, description, image } = block;

    return (
        <section className={`container ${styles.section}`}>
            <div className={styles.layout}>
                <div className={styles.content}>
                {label && <span className={styles.label}>{label}</span>}

                <h2 className={styles.title}>{title}</h2>

                <p className={styles.description}>{description}</p>
                
            </div>

            {typeof image === "object" && image?.url && (
                <Image
                src={image.url}
                alt={image.alt}
                width={600}
                height={400}
                className={styles.image}
             />
            )}
            </div>
        </section>
    )
}