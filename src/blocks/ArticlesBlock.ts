import type { Block } from "payload";

/**
 * Blokk for visning av utvalgte 
 * artikler på forsiden.
 */

export const ArticlesBlock: Block = {
    slug: "articles-block",
    interfaceName: "ArticlesBlockType",
    labels: {
        singular: "Artikler",
        plural: "Artikler",
    },
    fields: [
        {
            name: "title",
            type: "text",
            label: "Overskrift",
            required: true,
        },
        {
            name: "articles",
            type: "relationship",
            relationTo: "articles",
            label: "Artikler",
            hasMany: true,
            required: true,
        },
    ],
};