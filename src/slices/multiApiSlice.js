
// ====== slices/multiApiSlice.js ======
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const createApiThunk = (type, apiFn, defaultErrorMessage) =>
    createAsyncThunk(type, async (arg, thunkAPI) => {
        try {
            // pass signal first and payload (arg) as second param — apiFn can ignore the second param for GETs
            const response = await apiFn(thunkAPI.signal, arg);
            return response.data;
        } catch (err) {
            const status = err?.response?.status ?? null;
            if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
                return thunkAPI.rejectWithValue({ message: "Request cancelled", status });
            }
            const message = err?.response?.data?.message ?? err?.message ?? defaultErrorMessage ?? "Request failed";
            return thunkAPI.rejectWithValue({ message, status });
        }
    });




const actionTypeFetchUsers = "multiApi/fetchUsers";
const actionTypeFetchPosts = "multiApi/fetchPosts";
const actionTypeCreateUser = "multiApi/createUser";

// ===== GET API =====
export const fetchUsersApi = (signal) => {
    return axios.get("https://jsonplaceholder.typicode.com/users", { signal });
}
export const fetchPostsApi = (signal) => {
    return axios.get("https://jsonplaceholder.typicode.com/posts/1", { signal });
}
// ===== POST API =====
export const createUserApi = (signal, body) => {
    return axios.post("https://jsonplaceholder.typicode.com/users", body, { signal });
};

// use factory to create thunks
export const fetchUsers = createApiThunk(actionTypeFetchUsers, fetchUsersApi, "Failed to fetch users");
export const fetchPosts = createApiThunk(actionTypeFetchPosts, fetchPostsApi, "Failed to fetch posts");
export const createUser = createApiThunk(actionTypeCreateUser, createUserApi, "Failed to create user");



const multiApiSlice = createSlice({
    name: "multiApi",
    initialState: {
        users: [],
        posts: [],
        loading: {
            fetchUsers: false,
            fetchPosts: false,
        },
        error: {
            fetchUsers: false,
            fetchPosts: false,
        }
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(
                (action) => action.type.endsWith("/pending"),
                (state, action) => {
                    state.loading[action.type.split("/")[1]] = true;
                    state.error[action.type.split("/")[1]] = false;
                }
            )
            .addMatcher(
                (action) => action.type.endsWith("/rejected"),
                (state, action) => {
                    state.loading[action.type.split("/")[1]] = false;
                    state.error[action.type.split("/")[1]] = true;

                    const payload = action.payload;
                    const errMsg = (payload && typeof payload === "object") ? (payload.message ?? String(payload)) : (payload ?? action.error?.message ?? "Unknown error");
                    const status = (payload && typeof payload === "object" && "status" in payload) ? payload.status : null;

                    console.error(`[${action.type} errMsg,status =]`, errMsg, status ? `(status: ${status})` : "");
                    console.error(`[${action.type} action =]`, action);
                }
            )
            .addMatcher(
                (action) => action.type.endsWith("/fulfilled"),
                (state, action) => {

                    state.loading[action.type.split("/")[1]] = false;
                    state.error[action.type.split("/")[1]] = false;

                    if (action.type.startsWith(actionTypeFetchUsers)) {
                        state.users = action.payload;
                    }
                    if (action.type.startsWith(actionTypeFetchPosts)) {
                        state.posts =[ action.payload];
                    }
                    if (action.type.startsWith(actionTypeCreateUser)) {
                        state.users.push(action.payload); // append new user
                    }


                }
            )

    },
});


export default multiApiSlice.reducer;