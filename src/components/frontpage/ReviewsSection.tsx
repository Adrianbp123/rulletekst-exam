import type { ReviewsBlockType } from "@/payload-types"
import ReviewCard from "../reviews/ReviewCard"
import ContentGrid from "../shared/ContentGrid"
import styles from "./FrontPageSection.module.css"
import Link from "next/link"
import { Clapperboard } from "lucide-react"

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
        <section className={`container ${styles.section}`}>

            <div className={styles.sectionHeader}>
            <h2 className={styles.title}>{title}</h2>
            <Link href="/reviews" className={styles.link}>Se alle filmanmeldelser
            <Clapperboard size={20} aria-hidden="true" className={styles.clapperboard} />
            </Link>
            </div>

            <ContentGrid variant="reviews">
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