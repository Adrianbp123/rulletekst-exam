import { getPayload } from "payload";
import config from "@payload-config";
import ContentGrid from "@/components/shared/ContentGrid";
import ArticleCard from "@/components/articles/ArticleCard";
import PageIntro from "@/components/shared/PageIntro";
import { Newspaper } from "lucide-react";
import Pagination from "@/components/shared/Pagination";

type ArticlesPageProps = {
    searchParams: Promise <{
        page?:string;
    }>;
};


/**
 * Viser en oversikt over artikler fra Payload med paginering.
 * Henter artiklene og viser en melding dersom ingen finnes.
 * 
 * @param props.searchParams URL-parametere som inneholder sidetallet.
 * @returns JSX for artikkeloversikten.
 */
export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
    const { page } = await searchParams;

    const parsedPage = Number(page);
    const pageNumber =
    Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

    const payload = await getPayload({ config });

    const articles = await payload.find({
        collection: "articles",
        sort: "-publishedAt",
        page: pageNumber,
        limit: 6,
    });

    return (
        <main className="container">
            <PageIntro
            title="Artikler fra RulleTekst"
            description="Utforsk filmens verden gjennom spennende artikler hos RulleTekst"
            icon={Newspaper}
            />

            {articles.docs.length === 0 ? (
                <p>Ingen artikler er opprettet enda.</p>
            ) : (
                <ContentGrid>
                    {articles.docs.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </ContentGrid>
        )}

        {articles.totalPages > 1 && (
            <Pagination
            page={pageNumber}
            hasNext={articles.hasNextPage}
            hasPrevious={articles.hasPrevPage}
            basePath="/articles"
            />
        )}

        </main>
    );
}