import { getCatalogSlider } from "@/entities/banners";
import { CatalogFilterList } from "@/entities/catalog";
import {
  Container,
  SectionTitles,
  SkeletonBannerSlider,
  SkeletonSneakersItem,
} from "@/shared";
import { BannerContentSlides } from "@/widgets/banners";
import { Suspense } from "react";

export default async function Catalog() {
  const { catalogSlider, error } = await getCatalogSlider();
  return (
    <>
      <Suspense fallback={<SkeletonBannerSlider />}>
        <BannerContentSlides slide={catalogSlider} showError={error} />
      </Suspense>

      <section className="mt-20 margins-xs">
        <Container>
          <SectionTitles title={"Sneakers"} as={"h3"} align={"center"} />
          <Suspense
            fallback={
              <div className="grid gap-8 grid-cols-[repeat(auto-fit,_minmax(220px,_1fr))] mt-8">
                {Array.from({ length: 12 }).map((_, index) => (
                  <SkeletonSneakersItem key={index} />
                ))}
              </div>
            }
          >
            <CatalogFilterList />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
