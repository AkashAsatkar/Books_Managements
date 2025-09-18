

import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Divider,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { useSelector, useDispatch } from 'react-redux';

import BookTable from './components/BookTable';
import BookFormModal from './components/BookFormModal';
import ConfirmDialog from './components/ConfirmDialog';

import {
  fetchBooks,
  addBook,
  updateBook,
  deleteBook,
} from './store/booksSlice';

function App() {
  const dispatch = useDispatch();
  const { items: books, loading, error } = useSelector((state) => state.books);
  const { enqueueSnackbar } = useSnackbar();

  const [formOpen, setFormOpen] = useState(false);
  const [editBook, setEditBook] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleAddClick = () => {
    setEditBook(null);
    setFormOpen(true);
  };

  const handleEdit = (book) => {
    setEditBook(book);
    setFormOpen(true);
  };

  const handleDelete = (book) => {
    setDeleteTarget(book);
    setConfirmOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
  };

  const handleConfirmClose = () => {
    setConfirmOpen(false);
  };

  const handleFormSubmit = async (data) => {
    try {
      if (editBook) {
        await dispatch(updateBook({ id: editBook.id, book: data })).unwrap();
        enqueueSnackbar(' updated successfully', { variant: 'success' });
      } else {
        await dispatch(addBook(data)).unwrap();
        enqueueSnackbar(' added successfully', { variant: 'success' });
      }
      setFormOpen(false);
    } catch (err) {
      enqueueSnackbar(' Failed to save', { variant: 'error' });
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await dispatch(deleteBook(deleteTarget.id)).unwrap();
      enqueueSnackbar('deleted successfully', { variant: 'success' });
    } catch (err) {
      enqueueSnackbar(' Failed to delete ', { variant: 'error' });
    } finally {
      setConfirmOpen(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
     
      <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Box textAlign="center" mb={2}  sx={{
           backgroundColor: '#f080ceff',
           borderRadius: 2,
           boxShadow: 3,
          color: '#fff',
       }} >
          <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom padding="4px">
            📚 Book Management Dashboard
          </Typography>
          {/* <Typography variant="subtitle1" color="text.secondary">
            Manage your library with ease
          </Typography> */}
        </Box>
        <Divider />
        <Box display="flex" justifyContent="flex-end" mt={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddClick}
            sx={{ borderRadius: 2, px: 3 }}
          >
            ➕ Add Book
          </Button>
        </Box>
      </Paper>


      {error && (
        <Typography color="error" mb={2} align="center">
          {error}
        </Typography>
      )}

     
      <Paper elevation={2} sx={{ p: 2, borderRadius: 2 }}>
        <BookTable
          books={books}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Paper>

      <BookFormModal
        open={formOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        initialData={editBook}
      />

      <ConfirmDialog
        open={confirmOpen}
        onClose={handleConfirmClose}
        onConfirm={handleConfirmDelete}
        title="Delete Book"
        content={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </Container>
  );
}

export default App;
