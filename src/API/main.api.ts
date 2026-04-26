import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLogin, userLogout } from "../redux/services/auth/authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as any)?.auth?.token;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithRefresh = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);

  // 🔥 AUTO REFRESH TRIGGER
  if (result.error?.status === 401) {
    const refreshResult = await baseQuery(
      {
        url: "/auth/refresh-token",
        method: "POST",
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      const refreshData = (refreshResult.data as any)?.data;
      if (refreshData?.token) {
        api.dispatch(
          userLogin({
            token: refreshData.token,
            user: refreshData.user || null,
          })
        );
      }
      // retry original request
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(userLogout());
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRefresh,

  tagTypes: ["User"],

  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => "/auth/profile",
      providesTags: ["User"],
    }),

    getAllUsers: builder.query({
      query: () => "/auth/users",
    }),
  }),
});

export const {
  useGetProfileQuery,
  useGetAllUsersQuery,
} = apiSlice;