import { getPayload } from "payload";
import config from "@payload-config";
import ReviewCard from "@/components/reviews/ReviewCard";
import ContentGrid from "@/components/shared/ContentGrid";
import PageIntro from "@/components/shared/PageIntro";
import { Clapperboard } from "lucide-react";
import Pagination from "@/components/shared/Pagination";

type ReviewsPageProps = {
    searchParams: Promise<{
        page?: string;
    }>;
}

/**
 * Henter og viser en oversikt over filmanmeldelsene fra Payload med paginering.
 * 
 * @param props.searchParams URL-parametere som inneholder sidetallet.
 * @returns JSX for anmeldelsesoversikten.
 */
export default async function ReviewsPage({ searchParams }: ReviewsPageProps) {
    const { page } = await searchParams;

    const parsedPage = Number(page);
    const pageNumber = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;


    const payload = await getPayload({ config });

    const reviews = await payload.find({
        collection: "reviews",
        sort: "-publishedAt",
        page: pageNumber,
        limit: 4,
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

            {reviews.totalPages > 1 && (
                <Pagination
                page={pageNumber}
                hasNext={reviews.hasNextPage}
                hasPrevious={reviews.hasPrevPage}
                basePath="/reviews"
                />
            )}

        </main>
    );
}