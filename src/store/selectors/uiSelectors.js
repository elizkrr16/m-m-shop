import { createSelector } from '@reduxjs/toolkit';

const selectUIState = (state) => state.ui;

export const selectIsLoading = createSelector(
[selectUIState],
(ui) => ui.isLoading
);

export const selectIsMobileMenuOpen = createSelector(
[selectUIState],
(ui) => ui.isMobileMenuOpen
);

export const selectIsModalOpen = createSelector(
[selectUIState],
(ui) => ui.isModalOpen
);

export const selectNotification = createSelector(
[selectUIState],
(ui) => ui.notification
);