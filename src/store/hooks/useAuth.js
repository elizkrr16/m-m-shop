import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearAuthError,
} from '../slices/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, loading, error } = useAppSelector(
    (state) => state.auth
  );

  const login = async ({ username, password, email }) => {
    try {
      dispatch(loginStart());

      // имитация проверки
      await new Promise((resolve) => setTimeout(resolve, 700));

      if (!password || password.length < 3) {
        throw new Error('Слишком короткий пароль');
      }

      const role = username === 'admin' && password === '12345' ? 'admin' : 'user';

      dispatch(
        loginSuccess({
          id: Date.now().toString(),
          username,
          email,
          role,
        })
      );
    } catch (e) {
      dispatch(loginFailure(e.message || 'Ошибка авторизации'));
    }
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  const clearError = () => {
    dispatch(clearAuthError());
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout: logoutUser,
    clearError,
  };
};
