import type { ArticlesBlockType } from "@/payload-types";
import ArticleCard from "../articles/ArticleCard";
import ContentGrid from "../shared/ContentGrid";
import styles from "./FrontPageSection.module.css"
import Link from "next/link";
import { Newspaper } from "lucide-react";

type ArticlesSectionProps = {
    block: ArticlesBlockType;
};

/**
 * Viser utvalgte artikler på forsiden
 * ved hjelp av ArticleCard og ContentGrid.
 * 
 * @param block Data fra artikkelblokken i Payload.
 */
export default function ArticlesSection({ block }: ArticlesSectionProps) {
    const { title, articles } = block;

    return (
        <section className={`container ${styles.section}`}>

             <div className={styles.sectionHeader}>
            <h2 className={styles.title}>{title}</h2>
            <Link href="/articles" className={styles.link}>Se alle artikler
            <Newspaper size={20} aria-hidden="true" className={styles.newspaper} />
            </Link>
            </div>

            <ContentGrid>
                {articles.map((article) => {
                    if (typeof article !== "object") {
                        return null;
                    }

                    return <ArticleCard key={article.id} article={article} />;
                })}
            </ContentGrid>
        </section>
    )
}