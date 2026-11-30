import type { ReviewsBlockType } from "@/payload-types"
import ReviewCard from "../reviews/ReviewCard"
import ContentGrid from "../shared/ContentGrid"

type ReviewsSectionProps = {
    block: ReviewsBlockType;
};

/**
 * Viser utvalgte filmanmeldelser på forsiden
 * ved hjelp av ReviewCard og ContentGrid.
 * 
 * @param block Data fra filmanmeldelsesblokken i Payload.
 */
export default function ReviewsSection({ block }: ReviewsSectionProps) {
    const { title, reviews } = block;

    return (
        <section>
            <h2>{title}</h2>

            <ContentGrid>
                {reviews.map((review) => {
                    if (typeof review !== "object") {
                        return null;
                    }
                    return <ReviewCard key={review.id} review={review} />;
                })}
            </ContentGrid>
        </section>
    )
}