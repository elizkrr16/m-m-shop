import { createAsyncThunk } from '@reduxjs/toolkit';

export const loginThunk = createAsyncThunk(
'auth/login',
async ({ username, password }, { rejectWithValue }) => {
try {
await new Promise(resolve => setTimeout(resolve, 300));

  if (!username || !password) {
    return rejectWithValue('Укажите логин и пароль');
  }

  const role = username === 'admin' && password === '12345' ? 'admin' : 'user';
  const user = { username, role };

  localStorage.setItem('m-m-user', JSON.stringify(user));
  return user;
} catch (error) {
  return rejectWithValue(error.message || 'Ошибка входа');
}
}
);

export const registerThunk = createAsyncThunk(
'auth/register',
async ({ username, password }, { rejectWithValue }) => {
try {
await new Promise(resolve => setTimeout(resolve, 300));

  if (!username || !password) {
    return rejectWithValue('Укажите логин и пароль');
  }

  if (password.length < 3) {
    return rejectWithValue('Пароль должен быть минимум 3 символа');
  }

  const user = { username, role: 'user' };
  localStorage.setItem('m-m-user', JSON.stringify(user));
  return user;
} catch (error) {
  return rejectWithValue(error.message || 'Ошибка регистрации');
}
}
);

export const logoutThunk = createAsyncThunk(
'auth/logout',
async (_, { rejectWithValue }) => {
try {
localStorage.removeItem('m-m-user');
return null;
} catch (error) {
return rejectWithValue(error.message || 'Ошибка выхода');
}
}
);