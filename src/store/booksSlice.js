import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api';

export const fetchBooks = createAsyncThunk('books/fetchBooks', async () => {
  const response = await api.get('/books');
  return response.data;
});

export const addBook = createAsyncThunk('books/addBook', async (book) => {
  const response = await api.post('/books', book);
  return response.data;
});

export const updateBook = createAsyncThunk('books/updateBook', async ({ id, book }) => {
  const response = await api.put(`/books/${id}`, book);
  return response.data;
});

export const deleteBook = createAsyncThunk('books/deleteBook', async (id) => {
  await api.delete(`/books/${id}`);
  return id;
});

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
    
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      
      .addCase(addBook.pending, (state) => {
        state.error = null;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(addBook.rejected, (state, action) => {
        state.error = action.error.message;
      })

      
      .addCase(updateBook.pending, (state) => {
        state.error = null;
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        const index = state.items.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateBook.rejected, (state, action) => {
        state.error = action.error.message;
      })

    
      .addCase(deleteBook.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.items = state.items.filter((b) => b.id !== action.payload);
      })
      .addCase(deleteBook.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export default booksSlice.reducer;