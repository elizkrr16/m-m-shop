import { useQuery } from '@tanstack/react-query';
import { fetchPostById } from '../api/postsApi';

export function usePost(id) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => fetchPostById(id),
    enabled: !!id, // dependent query — запрос только если id есть
  });
}
