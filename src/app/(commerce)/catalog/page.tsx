import { getCatalogSlider } from "@/entities/banners";
import { SneakersFilterList } from "@/features";
import { Container, SectionTitles, SkeletonBannerSlider } from "@/shared";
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
          <Suspense fallback={<div>Loading filters...</div>}>
            <SneakersFilterList />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
