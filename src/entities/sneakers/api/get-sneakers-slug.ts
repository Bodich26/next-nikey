import { API_ROUTES } from "@/../routes";
import { SneakersSlugResponse } from "../model/type-sneakers";

export async function getSneakersSlug(
  slug: string,
): Promise<SneakersSlugResponse> {
  const API_URL = `${API_ROUTES.BASE_URL}${API_ROUTES.SNEAKERS.BY_SLUG(slug)}`;
  try {
    const response = await fetch(API_URL, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: SneakersSlugResponse = await response.json();

    if (!data.sneakerBySlug) throw new Error("Sneaker not found");

    return {
      sneakerBySlug: data.sneakerBySlug ?? null,
      rating: data.rating,
      success: data.success,
      error: data.error,
    };
  } catch (error) {
    return {
      sneakerBySlug: null,
      success: false,
      rating: 0,
      error: `Fetching Sneakers Slug error: ${error}`,
    };
  }
}
