import { getPayload } from "payload";
import config from "@payload-config";
import ContentGrid from "@/components/shared/ContentGrid";
import EventCard from "@/components/events/EventCard";
import PageIntro from "@/components/shared/PageIntro";
import { Popcorn } from "lucide-react";

/**
 * Henter og viser en oversikt over filmkveldene.
 * 
 * @returns JSX for filmkveldoversikten.
 */
export default async function EventsPage() {
    const payload = await getPayload({ config });

    const events = await payload.find({
        collection: "events",
        sort: "eventDate",
    });

    return (
        
        <main className="container">
            <PageIntro
            title="Filmkvelder hos RulleTekst"
            description="Del gode filmopplevelser og bli kjent med andre filmentusiaster"
            icon={Popcorn}
            />

            {events.docs.length === 0 ? (
                <p>Ingen filmkvelder er opprettet enda.</p>
            ) : (
                <ContentGrid>
                    {events.docs.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </ContentGrid>
            )}
        </main>
    )
}