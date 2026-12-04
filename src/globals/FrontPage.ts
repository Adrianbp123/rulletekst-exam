import { HeroBannerBlock } from "@/blocks/HeroBannerBlock";
import type { GlobalConfig } from "payload";
import { ReviewsBlock } from "@/blocks/ReviewsBlock";
import { ArticlesBlock } from "@/blocks/ArticlesBlock";
import { IntroBlock } from "@/blocks/IntroBlock";

/**
 * Global for forsiden med blokker som filmklubben
 * kan legge til, fjerne og endre rekkefølge på.
 */
export const FrontPage: GlobalConfig = {
    slug: "front-page",
    label: "Forside",
    access: {
        read: () => true,
    },
    fields: [
        {
            name: "layout",
            label: "Innhold",
            type: "blocks",
            blocks: [HeroBannerBlock, ReviewsBlock, ArticlesBlock, IntroBlock]
        },
    ],
};