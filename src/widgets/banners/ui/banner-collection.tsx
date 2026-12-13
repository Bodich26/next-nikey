import Image from "next/image";
import { Container, ShowErrors } from "@/shared";
import { BannerCollectionView } from "./banner-collection-view";
import { getCollectionBanner } from "@/entities/banners";
import { Suspense } from "react";
import { BannerCollectionSkeleton } from "./banner-collection-skeleton";

export const BannerCollection = async () => {
  const { collectionData, error: collectionError } =
    await getCollectionBanner();

  return (
    <section className="relative overflow-hidden bg-muted">
      <Image
        src="/bg-main.jpg"
        alt="bg-main"
        fill
        priority
        fetchPriority="high"
        className="object-cover object-center"
      />
      <Container>
        <div className="pt-20 pb-[100px] sm:pb-[175px]">
          {collectionError ? (
            <div className="mt-20">
              <ShowErrors error={collectionError} type={"full"} />
            </div>
          ) : collectionData.length === 0 ? (
            <div className="mt-8">
              <ShowErrors error="No popular sneakers found" type="border" />
            </div>
          ) : (
            <Suspense fallback={<BannerCollectionSkeleton />}>
              <BannerCollectionView collection={collectionData[0]} />
            </Suspense>
          )}
        </div>
      </Container>
    </section>
  );
};
