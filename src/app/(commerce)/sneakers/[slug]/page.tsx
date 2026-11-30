import { Suspense } from "react";
import { SkeletonBannerSlider } from "@/shared";
import {
  SneakerPage,
  SneakerSkeletonPage,
  SneakerReviewSkeleton,
  SneakerReviewBlock,
} from "@/widgets/sneakers/sneaker-page";
import { BannerContentSlides } from "@/widgets/banners";
import { getSneakersSlider } from "@/entities/sneakers";

type SneakerSlug = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Sneaker({ params }: SneakerSlug) {
  const { slug } = await params;
  const { sneakerSlider, error } = await getSneakersSlider(slug);

  return (
    <>
      <Suspense fallback={<SkeletonBannerSlider />}>
        <BannerContentSlides slide={sneakerSlider} showError={error} />
      </Suspense>

      <Suspense fallback={<SneakerSkeletonPage />}>
        <SneakerPage slug={slug} />
      </Suspense>

      <Suspense fallback={<SneakerReviewSkeleton />}>
        <SneakerReviewBlock slug={slug} />
      </Suspense>
    </>
  );
}
