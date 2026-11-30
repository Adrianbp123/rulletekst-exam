import config from "@payload-config"
import { getPayload } from "payload"
import HeroBanner from "@/components/frontpage/HeroBanner"
import ReviewsSection from "@/components/frontpage/ReviewsSection";
import ArticlesSection from "@/components/frontpage/ArticlesSection";

/**
 * Henter innholdet til forsiden fra Payload og viser
 * blokkene i rekkefølgen filmklubben har valgt.
 */
export default async function HomePage() {

  const payload = await getPayload({ config });

  const page = await payload.findGlobal({
    slug: "front-page",
  });

  const blocks = page.layout ?? [];

  return (
    <main>
      <h1>Filmklubben Rulletekst</h1>

      {blocks.map((block) => {
        // Viser riktig komponent basert på blokktypen.
        switch (block.blockType) {
          case "hero-banner-block":
          return (
            <HeroBanner
            key={block.id}
            block={block}
            />
          );

          case "reviews-block":
            return (
              <ReviewsSection
              key={block.id}
              block={block}
              />
            );

            case "articles-block":
              return (
                <ArticlesSection
                key={block.id}
                block={block}
                />
              )

          default:
            return null;
        }
      })}
    </main>
  )
}
