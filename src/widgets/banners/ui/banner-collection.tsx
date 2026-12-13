import { Container, ShowErrors } from "@/shared";
import { BannerCollectionView } from "./banner-collection-view";
import { getCollectionBanner } from "@/entities/banners";

export const BannerCollection = async () => {
  const { collectionData, error: collectionError } =
    await getCollectionBanner();

  return (
    <section className="bg-[url('/bg-main.jpg')] bg-cover bg-center bg-no-repeat">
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
            <BannerCollectionView collection={collectionData[0]} />
          )}
        </div>
      </Container>
    </section>
  );
};
