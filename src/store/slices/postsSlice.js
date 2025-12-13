import { createSlice } from '@reduxjs/toolkit';
import {
  fetchPostsThunk,
  fetchPostByIdThunk,
  createPostThunk,
  updatePostThunk,
  deletePostThunk,
} from '../thunks/postsThunks.js';

const initialState = {
  items: [],
  selectedPost: null,
  editingPost: null,
  loading: false,
  error: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setEditingPost: (state, action) => {
      state.editingPost = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetPosts: (state) => {
      state.items = [];
      state.selectedPost = null;
      state.editingPost = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch list
      .addCase(fetchPostsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostsThunk.fulfilled, (state, action) => {
        state.loading = false;

        const incoming = action.payload || [];
        const merged = [...state.items];

        // merge by id: обновляем существующие, добавляем новые в конец
        for (const post of incoming) {
          const idx = merged.findIndex((p) => p.id === post?.id);
          if (idx !== -1) merged[idx] = post;
          else merged.push(post);
        }

        state.items = merged;
      })
      .addCase(fetchPostsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка загрузки новостей';
      })

      // fetch one
      .addCase(fetchPostByIdThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostByIdThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPost = action.payload;
      })
      .addCase(fetchPostByIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка загрузки новости';
      })

      // create
      .addCase(createPostThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPostThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
      })
      .addCase(createPostThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка создания новости';
      })

      // update
      .addCase(updatePostThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePostThunk.fulfilled, (state, action) => {
        state.loading = false;

        const updated = action.payload;
        const idx = state.items.findIndex((p) => p.id === updated?.id);
        if (idx !== -1) state.items[idx] = updated;
        if (state.selectedPost?.id === updated?.id) state.selectedPost = updated;

        state.editingPost = null;
      })
      .addCase(updatePostThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка обновления новости';
      })

      // delete
      .addCase(deletePostThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePostThunk.fulfilled, (state, action) => {
        state.loading = false;
        const deletedId = action.payload;
        state.items = state.items.filter((p) => p.id !== deletedId);
        if (state.selectedPost?.id === deletedId) state.selectedPost = null;
        if (state.editingPost?.id === deletedId) state.editingPost = null;
      })
      .addCase(deletePostThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка удаления новости';
      });
  },
});

export const { setEditingPost, clearError, resetPosts } = postsSlice.actions;
export default postsSlice.reducer;
