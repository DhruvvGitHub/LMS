import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_PURCHASE_API = "http://localhost:3000/purchase";

export const purchaseApi = createApi({
  reducerPath: "purchaseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: COURSE_PURCHASE_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    createCheckoutSession: builder.mutation({
      query: (courseId) => ({
        url: `/checkout/create-checkout-session`, // assuming you send courseId in params
        method: "POST",
        body: {courseId}
      }),
    }),
  }),
});

export const { useCreateCheckoutSessionMutation } = purchaseApi;
