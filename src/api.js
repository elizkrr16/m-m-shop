import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
});


// GET: получить список постов (новостей бренда)
export const getPosts = async (limit = 5) => {
  try {
    const response = await api.get(`/posts?_limit=${limit}`);
    return response.data;
  } catch (error) {
    console.error('Ошибка GET:', error);
    throw error;
  }
};

// POST: создать новый пост (новость)
export const createPost = async (data) => {
  try {
    const response = await api.post('/posts', {
      title: data.title,
      body: data.body,
      userId: 1,
    });
    return response.data;
  } catch (error) {
    console.error('Ошибка POST:', error);
    throw error;
  }
};

// PUT: обновить пост целиком
export const updatePost = async (id, data) => {
  try {
    const response = await api.put(`/posts/${id}`, {
      id,
      title: data.title,
      body: data.body,
      userId: 1,
    });
    return response.data;
  } catch (error) {
    console.error('Ошибка PUT:', error);
    throw error;
  }
};

// DELETE: удалить пост
export const deletePost = async (id) => {
  try {
    await api.delete(`/posts/${id}`);
    return { success: true };
  } catch (error) {
    console.error('Ошибка DELETE:', error);
    throw error;
  }
};
