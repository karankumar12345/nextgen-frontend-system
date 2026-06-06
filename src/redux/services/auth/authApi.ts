import { apiSlice } from "../../../API/main.api";
import { userLogin, userLogout } from "./authSlice";

type LoginData = {
  email: string;
  password: string;
};

type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: string;
      username: string;
      email: string;
      full_name: string;
      role_id: number;
      profile_pic?: string | null;
      is_active?: boolean;
      is_verified?: boolean;
    };
  };
};

// API
export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    // REGISTER
    registerUser: builder.mutation<
      { message: string; data: { email: string; token: string } },
      FormData
    >({
      query: (data) => ({
        url: "/auth/register",
        method: "POST",
        body: data,
      }),
    }),
    activateUser: builder.mutation<
      { success: boolean; message: string },
      { activation_token: string; activation_code: string }
    >({
      query: ({ activation_token, activation_code }) => ({
        url: "/auth/activate-user",
        method: "POST",
        body: {
          activation_token,
          activation_code,
        },
      }),
    }),
    // LOGIN
    loginUser: builder.mutation<LoginResponse, LoginData>({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          const res = await queryFulfilled;
          dispatch(
            userLogin({
              token: res.data.data.token,
              user: res.data.data.user,
            })
          );
        } catch (err) {
          console.error(err);
        }
      },
    }),

    // LOGOUT (backend: POST)
    logoutUser: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
        credentials: "include",
      }),
      async onQueryStarted(_, { dispatch }) {
        dispatch(userLogout());
      },
    }),
    logoutFromAllDevices: builder.mutation({
      query: () => ({
        url: "/auth/logout-all",
        method: "POST",
        credentials: "include",
      }),
      async onQueryStarted(_, { dispatch }) {
        dispatch(userLogout());
      },
    }),
    logoutFromSelectedDevices: builder.mutation({
      query: (data) => ({
        url: "/auth/logout-selected",
        method: "POST",
        body: data,
        credentials: "include",
      }),
      async onQueryStarted(_, { dispatch }) {
        dispatch(userLogout());
      },
    }),

    // PROFILE (GET)
    getProfile: builder.query({
      query: () => ({
        url: "/auth/profile",
        method: "GET",
        credentials: "include",
      }),
      providesTags: ["User"],
    }),

    // UPDATE PROFILE (PUT)
    updateProfile: builder.mutation({
      query: (data) => ({
        url: "/auth/profile",
        method: "PUT",
        body: data,
        credentials: "include",
      }),
      invalidatesTags: ["User"],
    }),

    // CHANGE PASSWORD
    changePassword: builder.mutation({
      query: (data) => ({
        url: "/auth/change-password",
        method: "PUT",
        body: data,
        credentials: "include",
      }),
    }),

    // ALL USERS (ADMIN)
    getAllUsers: builder.query({
      query: () => ({
        url: "/auth/users",
        method: "GET",
        credentials: "include",
      }),
      providesTags: ["User"],
    }),
    getSessions: builder.query({
      query: () => ({
        url: "/auth/sessions",
        method: "GET",
        credentials: "include",
      }),
    }),

    // UPDATE USER ROLE (❗ depends backend - not shown but assuming)
    updateUserRole: builder.mutation({
      query: (data) => ({
        url: "/auth/users/role",
        method: "PUT",
        body: data,
      }),
    }),

    // DELETE USER (❗ backend missing route - confirm)
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/auth/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useActivateUserMutation,
  useLogoutUserMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useLogoutFromAllDevicesMutation,
  useLogoutFromSelectedDevicesMutation,
  useGetAllUsersQuery,
  useUpdateUserRoleMutation,
  useGetSessionsQuery,
  useDeleteUserMutation,
} = authApi;