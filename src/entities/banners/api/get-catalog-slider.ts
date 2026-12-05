import { API_ROUTES } from "@/../routes";
import { CatalogRes } from "../model/type-banners";

export async function getCatalogSlider() {
  const API_URL = `${API_ROUTES.BASE_URL}${API_ROUTES.CONTENTS.CATALOG}`;
  try {
    const response = await fetch(API_URL, { cache: "force-cache" });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: CatalogRes = await response.json();

    return {
      catalogSlider: data.catalogSlider ?? [],
      success: data.success,
      error: data.error,
    };
  } catch (error) {
    return {
      catalogSlider: [],
      success: false,
      error: `Fetching Sneakers Slug error: ${error}`,
    };
  }
}
