import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const addProductHandler = createAsyncThunk(
    "add-product-handler",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(`/products`, payload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const getAllProductsHandler = createAsyncThunk(
    "get-all-products-handler",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/products`);
            return response.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const getAProductHandler = createAsyncThunk(
    "get-a-product-handler",
    async (payload, { rejectWithValue }) => {
        const { productId } = payload;
        try {
            const response = await axiosInstance.get(`/products/${productId}`);
            return response.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const updateProductHandler = createAsyncThunk(
    "update-product-handler",
    async (payload, { rejectWithValue }) => {
        const { productId, updatedPayload } = payload;
        try {
            const response = await axiosInstance.put(`/products/${productId}`, updatedPayload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const deleteProductHandler = createAsyncThunk(
    "delete-product-handler",
    async (payload, { rejectWithValue }) => {
        const { productId } = payload;
        try {
            const response = await axiosInstance.delete(`/products/${productId}`);
            return response.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)