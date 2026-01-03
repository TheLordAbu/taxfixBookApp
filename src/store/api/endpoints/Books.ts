import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";

interface GetAllBooksParams {
  page?: number;
  searchQuery: string;
}

export const BooksApi = createApi({
  reducerPath: "books",
  baseQuery: fetchBaseQuery({ baseUrl: "https://openlibrary.org/" }),
  endpoints: (builder) => ({
    getAllBooks: builder.query<any, GetAllBooksParams>({
      query: ({ page, searchQuery }: GetAllBooksParams) => ({
        keepUnusedDataFor: 300,
        url: `/search.json?q=${searchQuery}&page=${page}`,
      }),
    }),
    getBookByKey: builder.query<any, string>({
      query: (coverEditionKey: string) => ({
        url: `/books/${coverEditionKey}.json`,
      }),
    }),
    getAuthorByKey: builder.query<any, string>({
      query: (authorKey: string) => ({
        url: `${authorKey}.json`,
      }),
    }),
  }),
});

export const {
  useGetAllBooksQuery,
  useGetBookByKeyQuery,
  useGetAuthorByKeyQuery,
} = BooksApi;
