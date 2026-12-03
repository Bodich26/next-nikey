import { API_ROUTES } from "@/../routes";
import { SneakersReviewsResponse } from "../model/type-reviews";

export async function getSneakersReviews(
  slug: string,
): Promise<SneakersReviewsResponse> {
  const API_URL = `${API_ROUTES.BASE_URL}${API_ROUTES.SNEAKERS.REVIEWS(slug)}`;
  try {
    const response = await fetch(API_URL, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: SneakersReviewsResponse = await response.json();

    return {
      sneakerReviews: data.sneakerReviews ?? [],
      success: data.success,
      error: data.error,
    };
  } catch (error) {
    return {
      sneakerReviews: [],
      success: false,
      error: `Fetching Sneakers reviews error: ${error}`,
    };
  }
}
