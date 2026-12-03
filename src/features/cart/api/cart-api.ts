import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  AddToCartReq,
  AddToCartRes,
  CartRes,
  RemoveFromCartReq,
  RemoveFromCartRes,
} from "../model/type-cart";
import { API_ROUTES } from "@/../routes";

export const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_ROUTES.BASE_URL}/${API_ROUTES.USER.ROOT}`,
  }),
  tagTypes: ["Cart"],
  endpoints: (builder) => ({
    getCart: builder.query<CartRes, void>({
      query: () => `${API_ROUTES.USER.CART}`,
      providesTags: ["Cart"],
    }),
    addToCart: builder.mutation<AddToCartRes, AddToCartReq>({
      query: ({ sneakerId, variantId, sizeId }) => ({
        url: `${API_ROUTES.USER.CART}`,
        method: "POST",
        body: { sneakerId, variantId, sizeId },
      }),
      invalidatesTags: ["Cart"],
    }),
    removeFromCart: builder.mutation<RemoveFromCartRes, RemoveFromCartReq>({
      query: ({ sneakerId, variantId, sizeId }) => ({
        url: `${API_ROUTES.USER.CART}`,
        method: "DELETE",
        body: { sneakerId, variantId, sizeId },
      }),
      invalidatesTags: ["Cart"],
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useRemoveFromCartMutation,
} = cartApi;
