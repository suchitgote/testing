import { configureStore } from "@reduxjs/toolkit";
import multiApiReducer from "../slices/multiApiSlice";


export default configureStore({
    reducer: {
        multiApi: multiApiReducer,
    },
});