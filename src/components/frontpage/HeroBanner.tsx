import type { HeroBannerBlockType } from "@/payload-types";
import Link from "next/link";
import Image from "next/image";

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
        <section>
            {typeof image === "object" && image?.url && (
                <Image
                    src={image.url}
                    alt={image.alt}
                    width={1200}
                    height={600}
                />
            )}

            <h2>{title}</h2>
            <p>{description}</p>

            <Link href={`/events/${eventId}`}>
            Les mer om filmkvelden
            </Link>
        </section>
    );
}