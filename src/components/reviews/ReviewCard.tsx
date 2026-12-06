import type { Review } from "@/payload-types";
import Image from "next/image";
import styles from "./ReviewCard.module.css";
import Link from "next/link";

import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react";


type ReviewCardProps = {
    review: Review;
};

const diceIcons = {
    "1": Dice1,
    "2": Dice2,
    "3": Dice3,
    "4": Dice4,
    "5": Dice5,
    "6": Dice6,
};


/**
 * Viser et anmeldelseskort med filmbilde, tittel og terningkast.
 * 
 * @param props.review Filmanmeldelsen som skal vises.
 * @returns JSX for anmeldelseskortet.
 */

export default function ReviewCard({ review }: ReviewCardProps) {
    const coverImage = review.coverImage;
    const DiceIcon = diceIcons[review.rating];

    return (
        <article className={styles.card}>
            <Link href={`/reviews/${review.id}`} className={styles.link}>
            {typeof coverImage === "object" && coverImage?.url && (
                <Image
                   className={styles.image}
                   src={coverImage.url}
                   alt={coverImage.alt || review.title}
                   width={600}
                   height={400}
                />
            )}

            <div className={styles.content}>
                <span className={styles.category}>Filmanmeldelse</span>
                <h2 className={styles.title}>{review.title}</h2>
                <p className={styles.rating}>
                    <DiceIcon size={26} aria-hidden="true" />
                    Terningkast: <span className={styles.number}>{review.rating}/6</span>
                    </p>
            </div>
            </Link>
        </article>
    )
}