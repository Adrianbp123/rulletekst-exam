import type { Block } from "payload";

export const IntroBlock: Block = {
    slug: "intro-block",
    interfaceName: "IntroBlockType",
    labels: {
        singular: "Introduksjon",
        plural: "Introduksjoner",
    },
    fields: [
        {
            name: "label",
            label: "Foroverskrift",
            type: "text",
            required: false,
        },
        {
            name: "title",
            label: "Overskrift",
            type: "text",
            required: true,
        },
        {
            name: "description",
            label: "Beskrivelse",
            type: "textarea",
            required: true,
        },
        {
            name: "image",
            label: "Bilde",
            type: "upload",
            relationTo: "media",
            required: false,
        }
    ],
};