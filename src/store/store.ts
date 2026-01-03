import { configureStore } from "@reduxjs/toolkit";
import search from "./slices/search";

import { BooksApi } from "./api/endpoints/Books";

const store = configureStore({
  reducer: {
    search,
    [BooksApi.reducerPath]: BooksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(BooksApi.middleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export default store;
