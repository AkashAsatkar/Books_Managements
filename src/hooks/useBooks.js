// import { useState, useEffect } from "react";
// import api from "../api";

// export default function useBooks() {
//   const [books, setBooks] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const fetchBooks = async () => {
//     setLoading(true);
//     try {
//       const { data } = await api.get("/books");
//       setBooks(data);
//       setError("");
//     } catch (err) {
//       setError("Failed to fetch books");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addBook = async (book) => {
//     const { data } = await api.post("/books", book);
//     setBooks((prev) => [...prev, data]);
//   };

//   const updateBook = async (id, book) => {
//     const { data } = await api.put(`/books/${id}`, book);
//     setBooks((prev) => prev.map((b) => (b.id === id ? data : b)));
//   };

//   const deleteBook = async (id) => {
//     await api.delete(`/books/${id}`);
//     setBooks((prev) => prev.filter((b) => b.id !== id));
//   };

//   useEffect(() => {
//     fetchBooks();
//   }, []);

//   return { books, loading, error, addBook, updateBook, deleteBook };
// }
