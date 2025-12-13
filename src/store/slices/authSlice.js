import { createSlice } from '@reduxjs/toolkit';
import { loginThunk, registerThunk, logoutThunk } from '../thunks/authThunks.js';

const initialState = {
user: null,
isAuthenticated: false,
role: null,
loading: false,
error: null,
};

const authSlice = createSlice({
name: 'auth',
initialState,
reducers: {
clearError: (state) => {
state.error = null;
},
setUser: (state, action) => {
state.user = action.payload.username;
state.role = action.payload.role;
state.isAuthenticated = true;
},
restoreSession: (state, action) => {
const { username, role } = action.payload;
state.user = username;
state.role = role;
state.isAuthenticated = true;
},
},
extraReducers: (builder) => {
// LOGIN
builder
.addCase(loginThunk.pending, (state) => {
state.loading = true;
state.error = null;
})
.addCase(loginThunk.fulfilled, (state, action) => {
state.loading = false;
state.user = action.payload.username;
state.role = action.payload.role;
state.isAuthenticated = true;
})
.addCase(loginThunk.rejected, (state, action) => {
state.loading = false;
state.error = action.payload || 'Ошибка входа';
});


// REGISTER
builder
  .addCase(registerThunk.pending, (state) => {
    state.loading = true;
    state.error = null;
  })
  .addCase(registerThunk.fulfilled, (state, action) => {
    state.loading = false;
    state.user = action.payload.username;
    state.role = action.payload.role;
    state.isAuthenticated = true;
  })
  .addCase(registerThunk.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload || 'Ошибка регистрации';
  });

// LOGOUT
builder
  .addCase(logoutThunk.fulfilled, (state) => {
    state.user = null;
    state.role = null;
    state.isAuthenticated = false;
    state.error = null;
    state.loading = false;
  })
  .addCase(logoutThunk.rejected, (state, action) => {
    state.error = action.payload || 'Ошибка выхода';
  });
},
});

export const { clearError, setUser, restoreSession } = authSlice.actions;
export default authSlice.reducer;