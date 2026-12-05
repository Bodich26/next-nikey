import { API_ROUTES } from "@/../routes";
import { CollectionResponse } from "../model/type-banners";

export async function getCollectionBanner(): Promise<CollectionResponse> {
  const API_URL = `${API_ROUTES.BASE_URL}${API_ROUTES.COLLECTIONS}`;
  try {
    const response = await fetch(API_URL, {
      cache: "force-cache",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    return {
      collectionData: data.collection || [],
      success: data.success,
      error: data.error,
    };
  } catch (error) {
    return {
      collectionData: [],
      success: false,
      error: `Fetching collection error: ${error}`,
    };
  }
}
