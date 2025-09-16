import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../features/posts/model/postsSlice";
import authReducer from "../features/auth/model/authSlice";

const store = configureStore({
  reducer: {
    posts: postsReducer,
    auth: authReducer,
  },
});

export default store;
