import axios from "axios";
import type { Book } from "../utils/types";

export const API_GETALL_BOOK = "http://localhost:8080/books";

export const API_ADD_BOOK = async (newBook: Book) => {
  const res = await axios.post("http://localhost:8080/books", newBook);
  return res.data;
};

export const API_UPDATE_BOOK = async (book: Book) => {
  const res = await axios.put(`http://localhost:8080/books/${book.id}`, book);
  return res.data;
};
