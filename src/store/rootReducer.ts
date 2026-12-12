import { combineReducers } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import { baseApi } from "../services/api/baseApi";

const rootReducer = combineReducers({
  auth: authReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export default rootReducer;