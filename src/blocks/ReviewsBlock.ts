import type { Block } from "payload";

/**
 * Blokk for visning av utvalgte 
 * filmanmeldelser på forsiden.
 */

export const ReviewsBlock: Block = {
    slug: "reviews-block",
    interfaceName: "ReviewsBlockType",
    labels: {
        singular: "Filmanmeldelser",
        plural: "Filmanmeldelser",
    },
    fields: [
        {
            name: "title",
            type: "text",
            label: "Overskrift",
            required: true,
        },
        {
            name: "reviews",
            type: "relationship",
            relationTo: "reviews",
            label: "Filmanmeldelser",
            hasMany: true,
            required: true,
        },
    ],
};