import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  AddToFavoritesReq,
  AddToFavoritesRes,
  FavoritesRes,
  RemoveFavoritesReq,
  RemoveFavoritesRes,
} from "../model/type-favorites";
import { API_ROUTES } from "@/../routes";

export const favoritesApi = createApi({
  reducerPath: "favoritesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_ROUTES.BASE_URL}/${API_ROUTES.USER.ROOT}`,
  }),
  tagTypes: ["Favorites"],
  endpoints: (builder) => ({
    getFavorites: builder.query<FavoritesRes, void>({
      query: () => `${API_ROUTES.USER.FAVORITES}`,
      providesTags: ["Favorites"],
    }),
    addToFavorites: builder.mutation<AddToFavoritesRes, AddToFavoritesReq>({
      query: ({ sneakerId }) => ({
        url: `${API_ROUTES.USER.FAVORITES}`,
        method: "POST",
        body: { sneakerId },
      }),
      invalidatesTags: ["Favorites"],
    }),
    removeFavorites: builder.mutation<RemoveFavoritesRes, RemoveFavoritesReq>({
      query: ({ sneakerId }) => ({
        url: `${API_ROUTES.USER.FAVORITES}`,
        method: "DELETE",
        body: { sneakerId },
      }),
      invalidatesTags: ["Favorites"],
    }),
  }),
});

export const {
  useGetFavoritesQuery,
  useAddToFavoritesMutation,
  useRemoveFavoritesMutation,
} = favoritesApi;
