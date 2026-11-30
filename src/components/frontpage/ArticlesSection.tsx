import type { ArticlesBlockType } from "@/payload-types";
import ArticleCard from "../articles/ArticleCard";
import ContentGrid from "../shared/ContentGrid";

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
        <section>
            <h2>{title}</h2>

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