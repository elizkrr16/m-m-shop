import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import {
  toggleSidebar,
  openModal,
  closeModal,
  showNotification,
  hideNotification,
} from '../slices/uiSlice';

export const useUI = () => {
  const dispatch = useAppDispatch();
  const { sidebarOpen, modalOpen, modalType, notification } = useAppSelector(
    (state) => state.ui
  );

  return {
    sidebarOpen,
    modalOpen,
    modalType,
    notification,
    toggleSidebar: () => dispatch(toggleSidebar()),
    openModal: (type) => dispatch(openModal(type)),
    closeModal: () => dispatch(closeModal()),
    showNotification: (message, type) =>
      dispatch(showNotification({ message, type })),
    hideNotification: () => dispatch(hideNotification()),
  };
};
