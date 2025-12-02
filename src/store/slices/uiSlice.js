import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: false,
  modalOpen: false,
  modalType: null, // 'add-product' | 'edit-product' | 'confirm-delete'
  notification: null, // { message, type }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    openModal(state, action) {
      state.modalOpen = true;
      state.modalType = action.payload;
    },
    closeModal(state) {
      state.modalOpen = false;
      state.modalType = null;
    },
    showNotification(state, action) {
      state.notification = action.payload; // { message, type }
    },
    hideNotification(state) {
      state.notification = null;
    },
  },
});

export const {
  toggleSidebar,
  openModal,
  closeModal,
  showNotification,
  hideNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
