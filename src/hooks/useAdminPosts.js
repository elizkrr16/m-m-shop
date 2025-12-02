import { useState } from 'react';
import { usePosts } from './usePosts';
import { usePostMutations } from './usePostMutations';

export function useAdminPosts() {
  const { data: posts = [], isLoading, isError, error, isFetching } = usePosts();
  const { createPost, updatePost, deletePost } = usePostMutations();

  const [editingPost, setEditingPost] = useState(null);

  const handlePostCreated = (data) => {
    createPost.mutate(data);
  };

  const handleEditingComplete = (data) => {
    if (!editingPost) return;
    updatePost.mutate({ id: editingPost.id, data });
    setEditingPost(null);
  };

  const handleDelete = (id) => {
    deletePost.mutate(id);
  };

  const startEdit = (post) => {
    setEditingPost(post);
  };

  const cancelEdit = () => {
    setEditingPost(null);
  };

  return {
    posts,
    isLoading,
    isError,
    error,
    isFetching,
    editingPost,
    handlePostCreated,
    handleEditingComplete,
    handleDelete,
    startEdit,
    cancelEdit,
    isCreating: createPost.isPending,
    isUpdating: updatePost.isPending,
    isDeleting: deletePost.isPending,
  };
}
