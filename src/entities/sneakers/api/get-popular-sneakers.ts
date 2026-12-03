import { API_ROUTES } from "@/../routes";
import { PopularSneakersResponse } from "../model/type-sneakers";

export async function getPopularSneakers(): Promise<PopularSneakersResponse> {
  const API_URL = `${API_ROUTES.BASE_URL}${API_ROUTES.SNEAKERS.POPULAR}`;

  try {
    const response = await fetch(API_URL, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: PopularSneakersResponse = await response.json();
    return {
      popularSneakers: data.popularSneakers || [],
      success: data.success,
      error: data.error,
    };
  } catch (error) {
    return {
      popularSneakers: [],
      success: false,
      error: `Fetching Popular Sneakers error: ${error}`,
    };
  }
}
