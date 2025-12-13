import {
fetchPostsThunk,
fetchPostByIdThunk,
createPostThunk,
updatePostThunk,
deletePostThunk,
} from '../thunks/postsThunks.js';
import { setEditingPost, clearError } from '../slices/postsSlice.js';
import {
selectAllPosts,
selectSelectedPost,
selectEditingPost,
selectPostsLoading,
selectPostsError,
} from '../selectors/postsSelectors.js';
import { useAppDispatch } from './useAppDispatch.js';
import { useAppSelector } from './useAppSelector.js';

export const usePosts = () => {
const dispatch = useAppDispatch();

const posts = useAppSelector(selectAllPosts);
const selectedPost = useAppSelector(selectSelectedPost);
const editingPost = useAppSelector(selectEditingPost);
const loading = useAppSelector(selectPostsLoading);
const error = useAppSelector(selectPostsError);

const fetchPosts = (limit) => {
dispatch(fetchPostsThunk(limit));
};

const fetchPostById = (id) => {
dispatch(fetchPostByIdThunk(id));
};

const createPost = (postData) => {
dispatch(createPostThunk(postData));
};

const updatePost = (id, postData) => {
dispatch(updatePostThunk({ id, postData }));
};

const deletePost = (id) => {
dispatch(deletePostThunk(id));
};

const setEditing = (post) => {
dispatch(setEditingPost(post));
};

const resetError = () => {
dispatch(clearError());
};

return {
posts,
selectedPost,
editingPost,
loading,
error,
fetchPosts,
fetchPostById,
createPost,
updatePost,
deletePost,
setEditingPost: setEditing,
clearError: resetError,
};
};