import type { Event } from "@/payload-types";
import Image from "next/image";
import styles from "./EventCard.module.css";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";

type EventCardProps = {
    event: Event;
};

/**
 * Viser et filmkveldkort med bilde, tittel, dato og sted.
 * 
 * @param props.event Filmkvelden som skal vises.
 * @returns JSX for filmkveldkortet.
 */

export default function EventCard({ event }: EventCardProps) {
    const coverImage = event.coverImage;
    const eventDate = event.eventDate;
    const formattedDate = new Date(eventDate).toLocaleString("no", {
        dateStyle: "long",
        timeStyle: "short",
    });

    return (
        <article className={styles.card}>
            <Link href={`/events/${event.id}`} className={styles.link}>
            {typeof coverImage === "object" && coverImage?.url && (
                <Image 
                    className={styles.image}
                    src={coverImage.url}
                    alt={coverImage.alt || event.title}
                    width={600}
                    height={400}
                />
            )}

            <div className={styles.content}>

                <span className={styles.category}>Filmkveld</span>

                <h2 className={styles.title}>{event.title}</h2>

                <div className={styles.info}>
                    <p className={styles.date}>
                        <CalendarDays size={18} aria-hidden="true" />
                        <time dateTime={event.eventDate}>
                            {formattedDate}
                        </time>
                    </p>

                    <p className={styles.location}>
                        <MapPin size={18} aria-hidden="true" />
                        {event.location}
                    </p>
                </div>
            </div>
            </Link>
        </article>
    )
}