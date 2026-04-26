import { createSlice } from "@reduxjs/toolkit";

type AuthUser = {
  id: string | number;
  username: string;
  email: string;
  full_name: string;
  role_id: number;
  profile_pic?: string | null;
  is_active?: boolean;
  is_verified?: boolean;
};

type AuthState = {
  token: string;
  user: AuthUser | null;
  isAuthenticated: boolean;
};

const initialState = {
  token: "",
  user: null,
  isAuthenticated: false,
} as AuthState;

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userRegistration: (state, action) => {
      state.token = action.payload;
    },
    userLogin: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
    },
    userLogout: (state) => {
      state.token = "";
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { userRegistration, userLogin, userLogout } =
  authSlice.actions;

export default authSlice.reducer;