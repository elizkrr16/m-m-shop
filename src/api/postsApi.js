import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: { 'Content-Type': 'application/json' },
});

export const fetchPosts = async () => {
  const res = await api.get('/posts?_limit=10');
  return res.data;
};

export const fetchPostById = async (id) => {
  const res = await api.get(`/posts/${id}`);
  return res.data;
};

export const createPostRequest = async (data) => {
  const res = await api.post('/posts', data);
  return res.data;
};

export const updatePostRequest = async ({ id, data }) => {
  const res = await api.put(`/posts/${id}`, data);
  return res.data;
};

export const deletePostRequest = async (id) => {
  await api.delete(`/posts/${id}`);
  return id;
};
