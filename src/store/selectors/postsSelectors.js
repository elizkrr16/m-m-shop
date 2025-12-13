import { createSelector } from '@reduxjs/toolkit';

export const selectPostsState = (state) => state.posts;

export const selectPostsItems = createSelector(
  [selectPostsState],
  (posts) => posts.items
);

export const selectPostsCount = createSelector(
  [selectPostsItems],
  (items) => items.length
);
