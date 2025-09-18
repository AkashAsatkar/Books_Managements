import React, { useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Stack, CircularProgress, Typography
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';

const genres = [
  'Fiction', 'Non-fiction', 'Science', 'Biography',
  'History', 'Fantasy', 'Mystery', 'Romance',
];

const statuses = ['Available', 'Issued'];

export default function BookFormModal({ open, onClose, onSubmit, initialData }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      author: '',
      genre: '',
      publishedYear: '',
      status: 'Available',
    },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({
        title: '',
        author: '',
        genre: '',
        publishedYear: '',
        status: 'Available',
      });
    }
  }, [initialData, reset]);

  const onFormSubmit = async (data) => {
    await onSubmit(data);
    reset();  
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth >
     
      <DialogTitle
        sx={{
          backgroundColor: '#f080ceff',
          color: '#fff',
          fontWeight: 'bold',
          borderRadius: 1,
          
        }}
      >
        {initialData ? '✏️ Edit Book' : '➕ Add New Book'}
      </DialogTitle>

      <DialogContent dividers>
        {/* <Typography variant="body2" color="text.secondary" mb={2}>
          Please fill in the details below. Fields marked with * are required.
        </Typography> */}
        <form id="book-form" onSubmit={handleSubmit(onFormSubmit)}>
          <Stack spacing={2}>
           
            <Controller
              name="title"
              control={control}
              rules={{ required: 'Title is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Title *"
                  variant="outlined"
                  error={!!errors.title}
                  helperText={errors.title?.message}
                  fullWidth
                />
              )}
            />
      
            <Controller
              name="author"
              control={control}
              rules={{ required: 'Author is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Author *"
                  variant="outlined"
                  error={!!errors.author}
                  helperText={errors.author?.message}
                  fullWidth
                />
              )}
            />
            
            <Controller
              name="genre"
              control={control}
              rules={{ required: 'Genre is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Genre *"
                  variant="outlined"
                  error={!!errors.genre}
                  helperText={errors.genre?.message}
                  fullWidth
                >
                  {genres.map((g) => (
                    <MenuItem key={g} value={g}>{g}</MenuItem>
                  ))}
                </TextField>
              )}
            />
           
            <Controller
              name="publishedYear"
              control={control}
              rules={{
                required: 'Published Year is required',
                pattern: {
                  value: /^\d{4}$/,
                  message: 'Enter a valid 4-digit year',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Published Year *"
                  variant="outlined"
                  error={!!errors.publishedYear}
                  helperText={errors.publishedYear?.message}
                  fullWidth
                />
              )}
            />
           
            <Controller
              name="status"
              control={control}
              rules={{ required: 'Status is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Status *"
                  variant="outlined"
                  error={!!errors.status}
                  helperText={errors.status?.message}
                  fullWidth
                >
                  {statuses.map((s) => (
                    <MenuItem key={s} value={s}>{s}</MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Stack>
        </form>
      </DialogContent>

      
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isSubmitting} variant="outlined">
          Cancel
        </Button>
        <Button
          type="submit"
          form="book-form"
          variant="contained"
          disabled={isSubmitting}
          startIcon={isSubmitting && <CircularProgress size={18} />}
        >
          {initialData ? 'Update' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
