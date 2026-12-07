import type { HeroBannerBlockType } from "@/payload-types";
import Link from "next/link";
import Image from "next/image";
import styles from "./HeroBanner.module.css"

type HeroBannerProps = {
    block: HeroBannerBlockType;
};

/**
 * Viser et banner med bilde, tittel, beskrivelse
 * og lenke til filmkveldens detaljside.
 * 
 * @param block Data fra bannerblokken i Payload.
 */
export default function HeroBanner({ block }: HeroBannerProps) {
    const { title, description, image, event } = block;

    const eventId = typeof event === "object" ? event.id : event;

    return (
        <section className={styles.hero}>
            {typeof image === "object" && image?.url && (
                <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    sizes="100vw"
                    className={styles.image}
                />
            )}

            <div className={styles.overlay} aria-hidden="true"></div>

            <div className={`container ${styles.content}`}>

                <span className={styles.category}>
                    Kommende filmkveld
                </span>

                <h1 className={styles.title}>{title}</h1>

                <p className={styles.description}>{description}</p>

                <Link
                   href={`/events/${eventId}`}
                   className="primary-button"
                >
                    Les mer om filmkvelden
                </Link>
            </div>
        </section>
    );
}