import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  DraftOrderIdApiRes,
  DraftOrderApiRes,
  CreateOrderRes,
  CreateOrderReq,
} from "../model/type-orders";
import { API_ROUTES } from "@/../routes";

export const ordersApi = createApi({
  reducerPath: "ordersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_ROUTES.BASE_URL}`,
  }),
  tagTypes: ["Orders"],
  endpoints: (builder) => ({
    getDraftOrder: builder.query<DraftOrderApiRes, string>({
      query: (id) => `${API_ROUTES.ORDERS.BY_ID(id)}`,
      providesTags: ["Orders"],
    }),
    createDraftOrder: builder.mutation<DraftOrderIdApiRes, void>({
      query: () => ({
        url: `${API_ROUTES.ORDERS.ROOT}`,
        method: "POST",
      }),
      invalidatesTags: ["Orders"],
    }),
    createOrder: builder.mutation<CreateOrderRes, CreateOrderReq>({
      query: (orderData) => ({
        url: `${API_ROUTES.ORDERS.CREATE}`,
        method: "POST",
        body: orderData,
      }),
    }),
  }),
});

export const {
  useGetDraftOrderQuery,
  useCreateDraftOrderMutation,
  useCreateOrderMutation,
} = ordersApi;
