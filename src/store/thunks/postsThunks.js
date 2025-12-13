import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPosts, getPostById, createPost, updatePost, deletePost } from '../../api/api.js';

export const fetchPostsThunk = createAsyncThunk(
  'posts/fetchPosts',
  async (limit = 6, { rejectWithValue }) => {
    try {
      return await getPosts(limit);
    } catch (e) {
      return rejectWithValue(e?.message || 'Не удалось загрузить новости');
    }
  }
);

export const fetchPostByIdThunk = createAsyncThunk(
  'posts/fetchPostById',
  async (id, { rejectWithValue }) => {
    try {
      return await getPostById(id);
    } catch (e) {
      return rejectWithValue(e?.message || 'Не удалось загрузить новость');
    }
  }
);

export const createPostThunk = createAsyncThunk(
  'posts/createPost',
  async (data, { rejectWithValue }) => {
    try {
      return await createPost(data);
    } catch (e) {
      return rejectWithValue(e?.message || 'Не удалось создать новость');
    }
  }
);

export const updatePostThunk = createAsyncThunk(
  'posts/updatePost',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      return await updatePost(id, data);
    } catch (e) {
      return rejectWithValue(e?.message || 'Не удалось обновить новость');
    }
  }
);

export const deletePostThunk = createAsyncThunk(
  'posts/deletePost',
  async (id, { rejectWithValue }) => {
    try {
      const result = await deletePost(id);
      return result?.id ?? id;
    } catch (e) {
      return rejectWithValue(e?.message || 'Не удалось удалить новость');
    }
  }
);
