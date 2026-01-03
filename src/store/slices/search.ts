import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface InitialStateProps {
  searchQuery: string;
}
const initialState: InitialStateProps = {
  searchQuery: "",
};
const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setSearchQuery } = searchSlice.actions;

export default searchSlice.reducer;
