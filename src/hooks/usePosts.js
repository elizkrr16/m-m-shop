import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from '../api/postsApi';

export const POSTS_QUERY_KEY = ['posts'];

export function usePosts() {
  return useQuery({
    queryKey: POSTS_QUERY_KEY,
    queryFn: fetchPosts,
    refetchInterval: 1000 * 60, // автообновление раз в минуту
    select: (data) => data.slice().reverse(), // пример select для оптимизации
  });
}
