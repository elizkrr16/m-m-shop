import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isMobileMenuOpen: false,
  isModalOpen: false,
  notification: null,  // { type, message }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // ЭКШЕН 1: Включить загрузку
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },

    // ЭКШЕН 2: Переключить мобильное меню
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },

    // ЭКШЕН 3: Открыть/закрыть модальное окно
    toggleModal: (state, action) => {
      state.isModalOpen = action.payload !== undefined ? action.payload : !state.isModalOpen;
    },

    // ЭКШЕН 4: Показать уведомление
    showNotification: (state, action) => {
      state.notification = action.payload;  // { type: 'success'|'error', message: '...' }
    },

    //  ЭКШЕН 5: Скрыть уведомление
    clearNotification: (state) => {
      state.notification = null;
    },
  },
});

export const { 
  setLoading, 
  toggleMobileMenu, 
  toggleModal, 
  showNotification, 
  clearNotification 
} = uiSlice.actions;
export default uiSlice.reducer;
