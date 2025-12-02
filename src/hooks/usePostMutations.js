import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createPostRequest,
  updatePostRequest,
  deletePostRequest,
} from '../api/postsApi';
import { POSTS_QUERY_KEY } from './usePosts';

export function usePostMutations() {
  const queryClient = useQueryClient();

  // CREATE 
  const createPost = useMutation({
    mutationFn: createPostRequest,
    onMutate: async (newPost) => {
      await queryClient.cancelQueries({ queryKey: POSTS_QUERY_KEY });

      const previousPosts = queryClient.getQueryData(POSTS_QUERY_KEY);

      queryClient.setQueryData(POSTS_QUERY_KEY, (old = []) => [
        { ...newPost, id: Date.now() },
        ...old,
      ]);

      return { previousPosts };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousPosts) {
        queryClient.setQueryData(POSTS_QUERY_KEY, context.previousPosts);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
    },
  });

  // UPDATE
  const updatePost = useMutation({
    mutationFn: updatePostRequest,
    onSuccess: (updatedPost) => {
      queryClient.setQueryData(POSTS_QUERY_KEY, (old = []) =>
        old.map((p) => (p.id === updatedPost.id ? updatedPost : p))
      );
    },
    onError: () => {
      
    },
  });

  // DELETE
  const deletePost = useMutation({
    mutationFn: deletePostRequest,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: POSTS_QUERY_KEY });
      const previousPosts = queryClient.getQueryData(POSTS_QUERY_KEY);

      queryClient.setQueryData(POSTS_QUERY_KEY, (old = []) =>
        old.filter((p) => p.id !== id)
      );

      return { previousPosts };
    },
    onError: (_error, _id, context) => {
      if (context?.previousPosts) {
        queryClient.setQueryData(POSTS_QUERY_KEY, context.previousPosts);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY });
    },
  });

  return { createPost, updatePost, deletePost };
}
