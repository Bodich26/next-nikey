import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SneakersFilterRes } from "../model/type-sneakers-filter";
import { API_ROUTES } from "@/../routes";

export const sneakersFilterApi = createApi({
  reducerPath: "sneakersFilterApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "",
  }),
  tagTypes: ["SneakersFilter"],
  endpoints: (builder) => ({
    getSneakersFilter: builder.query<SneakersFilterRes, string>({
      query: (params) => {
        const cleanQuery = params.replace(/^\?/, "");
        return cleanQuery
          ? `${API_ROUTES.SNEAKERS.ROOT}?${cleanQuery}`
          : API_ROUTES.SNEAKERS.ROOT;
      },
      providesTags: ["SneakersFilter"],
    }),
  }),
});

export const { useGetSneakersFilterQuery } = sneakersFilterApi;
