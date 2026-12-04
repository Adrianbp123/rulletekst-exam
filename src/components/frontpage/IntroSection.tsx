import type { IntroBlockType } from "@/payload-types";
import { Span } from "next/dist/trace";
import Image from "next/image";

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
        <section className="container">
            <div>
                {label && <span>{label}</span>}

                <h2>{title}</h2>

                <p>{description}</p>
            </div>

            {typeof image === "object" && image?.url && (
                <Image
                src={image.url}
                alt={image.alt}
                width={600}
                height={400}
             />
            )}
        </section>
    )
}