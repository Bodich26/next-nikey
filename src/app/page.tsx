import { Suspense } from "react";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { HeroGallery } from "@/widgets/hero-gallery";
import { NikeyBlogs, NikeyBlogsSkeleton } from "@/widgets/nikey-blogs";
import {
  PopularSneakers,
  PopularSneakersSkeleton,
} from "@/widgets/sneakers/popular-sneakers";
import { BannerCollection, BannerDiscount } from "@/widgets/banners";

export default function Home() {
  return (
    <div className="flex flex-col relative">
      <Header />
      <main className="flex-1">
        <BannerCollection />

        <Suspense fallback={<PopularSneakersSkeleton />}>
          <PopularSneakers />
        </Suspense>
        <BannerDiscount />
        <HeroGallery />
        <Suspense fallback={<NikeyBlogsSkeleton />}>
          <NikeyBlogs />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
