import { getPayload } from "payload";
import config from "@payload-config";
import { notFound } from "next/navigation";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";
import RegistrationForm from "@/components/events/RegistrationForm";
import richTextStyles from "@/components/shared/RichText.module.css";
import styles from "@/components/shared/DetailPage.module.css";

type EventPageProps = {
    params: Promise<{ id: string }>;
};


/**
 * Henter og viser informasjon om en bestemt filmkveld.
 * 
 * @param props.params URL-parametere som inneholder filmkveldens ID.
 * @returns JSX for detaljsiden til filmkvelden.
 */

export default async function EventPage({ params }: EventPageProps) {
    const { id } = await params;
    const eventId = Number(id);

    if (!Number.isInteger(eventId) || eventId <= 0) {
        notFound();
    }

    const payload = await getPayload({ config });

    const event = await payload.findByID({
        collection: "events",
        id: eventId,
        disableErrors: true,
    });

    if (!event) {
        notFound();
    }

    const coverImage = event.coverImage;
    const organizer = event.organizer;
    const eventDate = event.eventDate;
    const formattedDate = new Date(eventDate).toLocaleString("no", {
        dateStyle: "long",
        timeStyle: "short",
    });
    const description = event.description;
    const location = event.location;

    return (
        <main>
            <article>
                <header>
                    {typeof coverImage === "object" && coverImage?.url && (
                        <div className={styles.eventHero}>
                <Image
                   src={coverImage.url}
                   alt={coverImage.alt || event.title}
                   fill
                   sizes="100vw"
                   className={styles.eventHeroImage}
                />
                </div>
            )}

            <div className={`container ${styles.eventHeading}`}>
            <h1 className={styles.title}>{event.title}</h1>

            <div className={styles.metadata}>
                <time dateTime={eventDate}>{formattedDate}</time>
                <p>Sted: {location}</p>

                {typeof organizer === "object" && organizer?.name && (
                    <p>Arrangør: {organizer.name}</p>
                )}
                </div>
            </div>
            </header>

            <div className={`container ${styles.page}`}>

            
            <RichText data={description}
            className={richTextStyles.content} />
            <RegistrationForm eventId={event.id} eventTitle={event.title}/>
            </div>
            </article>
        </main>
    )
}
