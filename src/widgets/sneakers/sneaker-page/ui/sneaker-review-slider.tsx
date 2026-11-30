"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { ShowErrors } from "@/shared";
import { ReviewItem, sneakerReview } from "@/entities/reviews";

type ReviewSliderProps = {
  reviews: sneakerReview[];
  error?: string | null;
};

export const SneakerReviewSlider = ({ reviews, error }: ReviewSliderProps) => {
  if (error) {
    return <ShowErrors type="full" error={error} />;
  }

  if (reviews.length === 0) {
    return (
      <ShowErrors
        type="border"
        error="There are no reviews for these sneakers yet."
      />
    );
  }

  return (
    <>
      <Swiper
        modules={[Pagination, Navigation]}
        pagination={{
          el: ".slider-arrow-review-pagination",
          clickable: true,
        }}
        navigation={{
          nextEl: ".slider-arrow-review-next",
          prevEl: ".slider-arrow-review-prev",
        }}
        slidesPerView={2}
        spaceBetween={32}
        height={240}
        className="review-slider mt-12"
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: reviews.length < 2 ? reviews.length : 2,
            centeredSlides: reviews.length < 2,
          },
          1024: {
            slidesPerView: reviews.length < 3 ? reviews.length : 3,
            centeredSlides: reviews.length < 3,
          },
        }}
      >
        {reviews.map((item, index) => (
          <SwiperSlide key={item.id ?? index}>
            <ReviewItem
              userIconSrc={item.user.image}
              userName={item.user.name}
              reviewGrade={item.rating}
              reviewComment={item.comment}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="slider-controller-review">
        <div className="swiper-button-prev slider-arrow-review slider-arrow-review-prev" />
        <div className="swiper-button-next slider-arrow-review slider-arrow-review-next" />
        <div className="swiper-pagination slider-arrow-review-pagination" />
      </div>
    </>
  );
};
