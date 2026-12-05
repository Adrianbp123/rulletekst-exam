import type { Review } from "@/payload-types";
import styles from "./ReviewFactBox.module.css";
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react";

type ReviewFactBoxProps = {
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
 * Viser en faktaboks med informasjon om filmen.
 * 
 * @param props.review Filmanmeldelsen som inneholder filminformasjonen.
 * @returns JSX for faktaboksen.
 */
export default function ReviewFactBox({ review }: ReviewFactBoxProps) {
    const DiceIcon = diceIcons[review.rating];

    return (
        <section className={styles.factBox}>
            <h2>Fakta om filmen</h2>

            <dl className={styles.grid}>
                <div className={`${styles.fact} ${styles.rating}`}>
                    <dt>Terningkast</dt>
                <dd>
                  <DiceIcon size={48} aria-hidden="true" />
                  {review.rating}/6
                    </dd>
                </div>

                <div className={styles.fact}>
                <dt>Filmtittel</dt>
                <dd>{review.title}</dd>
                </div>

                <div className={styles.fact}>
                <dt>Regissør</dt>
                <dd>{review.director}</dd>
                </div>

                <div className={styles.fact}>
                <dt>Spilletid</dt>
                <dd>{review.runtime} minutter</dd>
                </div>

                <div className={styles.fact}>
                <dt>Aldersgrense</dt>
                <dd>
                    {review.ageRating === "A" ? "Tillatt for alle"
                    : `${review.ageRating} år`}
                </dd>
                </div>

                <div className={`${styles.fact} ${styles.cast}`}>
                <dt>Hovedrolleinnehavere</dt>
                <dd>
                    <ul>
                        {review.cast.map((actor, index) => (
                            <li key={actor.id ?? index}>{actor.name}</li>
                        ))}
                    </ul>
                </dd>
                </div>
            </dl>

        </section>
    )
}