import type { Block } from "payload";

/**
 * Bannerblokk for forsiden med tittel, beskrivelse,
 * bilde og relasjon til en filmkveld.
 */
export const HeroBannerBlock: Block = {
    slug: "hero-banner-block",
    interfaceName: "HeroBannerBlockType",
    labels: {
        singular: "Hero-banner",
        plural: "Hero-bannere",
    },
    fields: [
        {
            name: "title",
            type: "text",
            label: "Tittel",
            required: true,
        },
        {
            name: "description",
            type: "textarea",
            label: "Beskrivelse",
            required: true,
        },
        {
            name: "image",
            type: "upload",
            relationTo: "media",
            label: "Bannerbilde",
            required: true,
        },
        {
            name: "event",
            type: "relationship",
            relationTo: "events",
            label: "Filmkveld",
            required: true,
        },
    ]
}