import React from "react";
import { Container } from "@/shared";
import { getSneakersReviews } from "@/entities/reviews";
import { SneakerReviewSlider } from "./sneaker-review-slider";

type Props = {
  slug: string;
};

export const SneakerReviewBlock = async ({ slug }: Props) => {
  const { sneakerReviews, error: sneakerReviewsError } =
    await getSneakersReviews(slug);

  return (
    <Container>
      <SneakerReviewSlider
        reviews={sneakerReviews ?? []}
        error={sneakerReviewsError}
      />
    </Container>
  );
};
