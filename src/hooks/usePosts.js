import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../api/api.js";

const POSTS_LIMIT = 6;

export const usePosts = () => {
  return useQuery({
    queryKey: ["posts", POSTS_LIMIT],
    queryFn: () => getPosts(POSTS_LIMIT),
  });
};
