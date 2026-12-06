import { getPayload } from "payload";
import config from "@payload-config";
import ReviewCard from "@/components/reviews/ReviewCard";
import ContentGrid from "@/components/shared/ContentGrid";
import PageIntro from "@/components/shared/PageIntro";
import { Clapperboard } from "lucide-react";

/**
 * Henter og viser en oversikt over filmanmeldelsene fra Payload CMS.
 * 
 * @returns JSX for anmeldelsesoversikten.
 */
export default async function ReviewsPage() {
    const payload = await getPayload({ config });

    const reviews = await payload.find({
        collection: "reviews",
        sort: "-publishedAt",
    });

    return (
        <main className="container">
          <PageIntro
            title="Filmanmeldelser fra RulleTekst"
            description="Oppdag nye filmer og les våre meninger om filmene vi har sett"
            icon={Clapperboard}
            />

        {reviews.docs.length === 0 ? (
            <p>Ingen filmanmeldelser er opprettet enda.</p>
        ) : (
            <ContentGrid variant="reviews">
                {reviews.docs.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                ))}
            </ContentGrid>
            )}
        </main>
    );
}