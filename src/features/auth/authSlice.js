import { createSlice } from "@reduxjs/toolkit"
import { getAuthenticateUserHandler, logoutHandler } from "./authAPI"

const initialState = {
    user: null,
    loading: true,
    error: null
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAuthenticateUserHandler.pending, (state) => {
                state.loading = true;
            })
            .addCase(getAuthenticateUserHandler.fulfilled, (state, action) => {
                state.user = action.payload;
                state.loading = false;
                state.error = null;
            })
            .addCase(getAuthenticateUserHandler.rejected, (state, action) => {
                state.loading = false;

                if (action.payload?.silent) {
                    state.error = null;
                    state.user = null;
                    return;
                }

                state.error = action.payload?.message || "Authentication error";
                state.user = null;
            })
            .addCase(logoutHandler.fulfilled, (state) => {
                state.user = null;
                state.error = null;
                state.loading = false;
            });
    }
})

export const { logout } = authSlice.actions;
export default authSlice.reducer;