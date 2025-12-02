import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,          // 1 минута данные считаются свежими
      gcTime: 1000 * 60 * 5,         // 5 минут хранятся в кэше
      retry: 2,                      // до 2 повторов при ошибке
      refetchOnWindowFocus: false,   // не перезапрашивать при фокусе окна
    },
    mutations: {
      retry: 1,
    },
  },
});
