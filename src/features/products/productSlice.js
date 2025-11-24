import { createSlice } from "@reduxjs/toolkit"
import { addProductHandler, getAllProductsHandler } from "./productAPI"

const initialState = {
    products: null,
    loading: true,
    error: null
}

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(getAllProductsHandler.pending, (state) => {
            state.loading = true;
        })
        .addCase(getAllProductsHandler.fulfilled, (state, action) => {
            state.products = action.payload.data;
            state.loading = false;
        })
        .addCase(getAllProductsHandler.rejected, (state) => {
            state.products = null;
            state.loading = false;
        })
        .addCase(addProductHandler.pending, (state) => {
            state.loading = true;
        })
        .addCase(addProductHandler.fulfilled, (state, action) => {
            state.products = [action.payload.data, ...(state.products || [])];
            state.loading = false;
        })
        .addCase(addProductHandler.rejected, (state, action) => {
            state.error = action.payload;
            state.loading = false;
        })
    }
})

export default productSlice.reducer;