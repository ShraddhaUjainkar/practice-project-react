import { DummyFeedApi } from "@/data/api/DummyFeedApi";
import { BeeceptorPostRepository } from "@/data/repositories/BeeceptorPostRepository";
import { fetchPostsUseCase } from "@/domain/use-cases/fetchPosts";
import { useQuery } from "@tanstack/react-query";

export function useGetPosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const api = new DummyFeedApi();
      const repo = new BeeceptorPostRepository(api);
      const usecase = new fetchPostsUseCase(repo);
      return usecase.excute();
    },
    staleTime: 5 * 60 * 1000,
  });
}
