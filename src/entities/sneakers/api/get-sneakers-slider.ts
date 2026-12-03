import { API_ROUTES } from "@/../routes";
import { SneakersSliderResponse } from "../model/type-sneakers";

export async function getSneakersSlider(
  slug: string,
): Promise<SneakersSliderResponse> {
  const API_URL = `${API_ROUTES.BASE_URL}${API_ROUTES.SNEAKERS.SLIDER(slug)}`;
  try {
    const response = await fetch(API_URL, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: SneakersSliderResponse = await response.json();

    return {
      sneakerSlider: data.sneakerSlider ?? [],
      success: data.success,
      error: data.error,
    };
  } catch (error) {
    return {
      sneakerSlider: [],
      success: false,
      error: `Fetching Sneakers Slug error: ${error}`,
    };
  }
}
