import { API_ROUTES } from "@/../routes";
import { BlogsResponse } from "../model/type-blogs";

export async function getBlogs(): Promise<BlogsResponse> {
  const API_URL = `${API_ROUTES.BASE_URL}${API_ROUTES.BLOGS}`;
  try {
    const response = await fetch(API_URL, {
      cache: "no-cache",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return {
      blogsData: data.blogs || [],
      success: data.success,
      error: data.error,
    };
  } catch (error) {
    return {
      blogsData: [],
      success: false,
      error: `Fetching blogs error: ${error}`,
    };
  }
}
