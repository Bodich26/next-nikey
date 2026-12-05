import { Container } from "@/shared";
import Image from "next/image";

export const BannerCollectionSkeleton = () => {
  return (
    <section className="bg-[url('/bg-main.jpg')] bg-cover bg-center bg-no-repeat">
      <Container>
        <div
          className="pt-20 pb-[100px] sm:pb-[175px] animate-pulse"
          role="status"
        >
          <div className="flex flex-col-reverse lg:flex-row justify-between items-center mt-20">
            <div className="flex flex-col gap-5 w-full lg:max-w-[500px] items-center sm:items-start">
              {/* Заголовок */}
              <div className="relative h-[88px] sm:h-[122px] w-full max-w-[500px] max-[1023px]:max-w-[700px]! max-[1023px]:h-[72px]! rounded-xl bg-indigo-200/20 overflow-hidden max-[1023px]:mt-9">
                <div className="banner-skeleton-shimmer" />
              </div>

              {/* Описание */}
              <div className="flex flex-col gap-3.5 w-full items-center sm:items-start">
                <div className="relative h-6 w-full max-w-[648px] rounded-md bg-indigo-200/15 overflow-hidden">
                  <div className="banner-skeleton-shimmer" />
                </div>
                <div className="relative h-6 w-11/12 max-w-[648px] rounded-md bg-indigo-200/15 overflow-hidden">
                  <div className="banner-skeleton-shimmer" />
                </div>
                <div className="relative h-6 w-4/5 max-w-[550px] rounded-md bg-indigo-200/15 overflow-hidden">
                  <div className="banner-skeleton-shimmer" />
                </div>
              </div>

              {/* Кнопка */}
              <div className="relative mt-2 h-12 w-44 rounded-lg bg-indigo-300/20 overflow-hidden">
                <div className="banner-skeleton-shimmer" />
              </div>
            </div>

            <div className="relative w-full overflow-hidden">
              <div className="relative w-full flex justify-center items-center">
                <div className="slider-bg-card w-[280px] h-[480px] sm:h-[600px] sm:w-[350px] md:w-[410px] md:h-[745px] rounded-xl opacity-50 bg-indigo-900 p-6 flex flex-col justify-between">
                  <div className="relative h-[60px] w-full max-w-[60px] rounded-xl bg-indigo-200/20 overflow-hidden">
                    <div className="banner-skeleton-shimmer" />
                  </div>
                  <div>
                    <div className="relative h-[40px] w-full max-w-[230px] rounded-xl bg-indigo-200/20 overflow-hidden mb-3">
                      <div className="banner-skeleton-shimmer" />
                    </div>
                    <div className="relative h-[50px] w-full max-w-[290px] rounded-xl bg-indigo-200/20 overflow-hidden mb-2">
                      <div className="banner-skeleton-shimmer" />
                    </div>
                  </div>
                </div>

                {/* Кроссовок по сетке оригинала */}
                <div className="absolute slider-xs-bottom max-[440px]:translate-y-[17%] max-[440px]:translate-x-[5%] max-[440px]:w-[98%] max-[640px]:translate-x-[16%] slider-xs-left sm:left-[13%] lg:left-[5%] lg:w-[95%] md:w-[70%] sm:w-[65%] max-[640px]:w-[80%] md:bottom-[22%] bottom-[40%] z-10 pointer-events-none">
                  <div className="relative sneaker-rim-pulse">
                    <Image
                      src="/sneaker-skeleton.svg"
                      alt=""
                      aria-hidden="true"
                      width={520}
                      height={355}
                      className="w-full h-auto object-contain select-none"
                    />

                    <div
                      aria-hidden="true"
                      className="sneaker-masked-beam absolute inset-0"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
