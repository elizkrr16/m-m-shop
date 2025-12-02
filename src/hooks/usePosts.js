import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from '../api/postsApi';

export const POSTS_QUERY_KEY = ['posts'];

export function usePosts() {
  return useQuery({
    queryKey: POSTS_QUERY_KEY,
    queryFn: fetchPosts,
    staleTime: 1000 * 60,
    refetchInterval: 1000 * 60,
    select: (data) => data.slice().reverse(),
  });
}
