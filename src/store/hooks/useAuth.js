import { useAppDispatch } from './useAppDispatch.js';
import { useAppSelector } from './useAppSelector.js';
import { loginThunk, registerThunk, logoutThunk } from '../thunks/authThunks.js';
import {
selectUser,
selectIsAuthenticated,
selectAuthError,
selectIsAdmin,
} from '../selectors/authSelectors.js';
import { clearError } from '../slices/authSlice.js';

export const useAuth = () => {
const dispatch = useAppDispatch();

const user = useAppSelector(selectUser);
const isAuthenticated = useAppSelector(selectIsAuthenticated);
const error = useAppSelector(selectAuthError);
const isAdmin = useAppSelector(selectIsAdmin);

const login = (username, password) =>
dispatch(loginThunk({ username, password }));

const register = (username, password) =>
dispatch(registerThunk({ username, password }));

const logout = () => dispatch(logoutThunk());

const resetError = () => dispatch(clearError());

return {
user,
isAuthenticated,
error,
isAdmin,
login,
register,
logout,
resetError,
};
};