import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_ADD_BOOK, API_GETALL_BOOK, API_UPDATE_BOOK } from "../../apis/apis";
import axios from "axios";
import type { Book } from "../../utils/types";

export const getAllBook = createAsyncThunk("books/getAll", async () => {
  const res = await axios.get(API_GETALL_BOOK);
  return res.data;
});

export const addBook = createAsyncThunk("books/add", async (newBook: Book) => {
  return API_ADD_BOOK(newBook);
});

export const deleteBook = createAsyncThunk("books/delete", async (id: number | string) => {
  await axios.delete(`http://localhost:8080/books/${id}`);
  return id;
});

export const updateBook = createAsyncThunk("books/update", async (book: Book) => {
  const res = await API_UPDATE_BOOK(book);
  return res;
});

const bookSlice = createSlice({
  name: "books",
  initialState: {
    books: [] as Book[],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllBook.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllBook.fulfilled, (state, action) => {
        state.books = action.payload;
        state.loading = false;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.books.push(action.payload);
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.books = state.books.filter((item) => item.id !== action.payload);
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        const idx = state.books.findIndex((b) => b.id === action.payload.id);
        if (idx !== -1) {
          state.books[idx] = action.payload;
        }
      });
  },
});

export default bookSlice.reducer;
