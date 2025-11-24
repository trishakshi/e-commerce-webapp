import { configureStore } from "@reduxjs/toolkit";
import authRouter from '../features/auth/authSlice'
import productReducer from '../features/products/productSlice'

export const store = configureStore({
    reducer: {
        auth: authRouter,
        product: productReducer
    }
})