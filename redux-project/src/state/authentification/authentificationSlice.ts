import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

export const LogInRequest = createAsyncThunk<
  LoginResults,                                         // return type
  LoginModel,                                           // argument type
  { rejectValue: RejectedValue }                        // error type
>(
  "AuthentificationSlice/Login",
  async (user: LoginModel, { rejectWithValue }) => {
    try {
        // if a BE would be there
        //const response = await axios.post<LoginResults>("/api/login", null, {
        //    headers: {
        //        Authorization: "Basic " + btoa(user.email + ":" + user.password),
        //    },
        //});

    // if (response.status === 200) {
    //    const userData: LoginResults = response.data;
    //    localStorage.setItem("user", JSON.stringify(userData.user));
    //    axios.defaults.headers.common.Authorization = `Bearer ${userData.user.token}`;
    //    return userData;
    //} else {
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (user.email === "admin@test.com" && user.password === "1234") {
        const fakeUser = {
          id: "1",
          email: user.email,
          token: "fake-admin-token",
          role: "admin" as UserRole,
        };

        localStorage.setItem("user", JSON.stringify(fakeUser));

        return { user: fakeUser };
      }

      if (user.email === "owner@test.com" && user.password === "1234") {
        const fakeUser = {
          id: "2",
          email: user.email,
          token: "fake-owner-token",
          role: "owner" as UserRole,
        };

        localStorage.setItem("user", JSON.stringify(fakeUser));

        return { user: fakeUser };
      }

      if (user.email === "guest@test.com" && user.password === "1234") {
        const fakeUser = {
          id: "3",
          email: user.email,
          token: "fake-guest-token",
          role: "guest" as UserRole,
        };

        localStorage.setItem("user", JSON.stringify(fakeUser));

        return { user: fakeUser };
      }
      
      return rejectWithValue({
          message: "Unexpected response",
          status: 401,
      });
    //}
    } catch (error : any) {
        //const status = error.response?.status || 500;
        //const message = error.response?.data?.detail || "Login failed";
        return rejectWithValue({ 
          message: "Login failed",
          status: 500, 
        });
    }
});

const authSlice = createSlice({
  name: "authentificationSlice",
  initialState,
  reducers: {
    logoutAuth: (state) => {
        state.user = null;
        state.loading = false;
        state.error = "";
        axios.defaults.headers.common.Authorization = "";
        localStorage.removeItem("user");
    },
    loadUserFromStorage(state) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        state.user = JSON.parse(storedUser);
        axios.defaults.headers.common.Authorization = `Bearer ${state.user?.token}`;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(LogInRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(LogInRequest.fulfilled, (state, action: PayloadAction<LoginResults>) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(LogInRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message ?? 'Error in application';
      })
  },
});

export const { logoutAuth, loadUserFromStorage } = authSlice.actions;
export default authSlice.reducer;