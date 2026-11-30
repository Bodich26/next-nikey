import { getPopularSneakers, SneakersCatalogItem } from "@/entities/sneakers";
import { Container, SectionTitles, ShowErrors } from "@/shared";

export const PopularSneakers = async () => {
  const { popularSneakers, error: popularSneakersError } =
    await getPopularSneakers();

  return (
    <section className="mt-20 margins-xs">
      <Container>
        <SectionTitles title="Popular sneakers" as="h3" align="center" />

        {popularSneakersError ? (
          <div className="mt-8">
            <ShowErrors error={popularSneakersError} type="full" />
          </div>
        ) : popularSneakers.length === 0 ? (
          <div className="mt-8">
            <ShowErrors error="No popular sneakers found" type="border" />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-[repeat(auto-fit,_minmax(220px,_1fr))] gap-8">
            {popularSneakers.map((item) => (
              <SneakersCatalogItem key={item.id} sneaker={item} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};
