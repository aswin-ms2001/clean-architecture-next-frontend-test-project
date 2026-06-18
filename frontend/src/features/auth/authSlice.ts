import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  loading: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  userId: null,
  loading: true,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setUser: (state, action) => {
      state.isAuthenticated = true;
      state.userId = action.payload.userId;
    },

    clearUser: (state) => {
      state.isAuthenticated = false;
      state.userId = null;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setUser,
  clearUser,
  setLoading,
} = authSlice.actions;

export default authSlice.reducer;