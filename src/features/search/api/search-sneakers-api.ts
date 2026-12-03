import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SearchSneakersRes } from "../model/type-search";
import { API_ROUTES } from "@/../routes";

export const searchSneakersApi = createApi({
  reducerPath: "searchSneakersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_ROUTES.BASE_URL}`,
  }),
  tagTypes: ["searchSneakers"],
  endpoints: (builder) => ({
    getSearchSneakers: builder.query<SearchSneakersRes, string>({
      query: (model) => ({
        url: API_ROUTES.SNEAKERS.SEARCH,
        params: { model },
      }),
      providesTags: ["searchSneakers"],
    }),
  }),
});

export const { useGetSearchSneakersQuery } = searchSneakersApi;
