import { DummyFeedApi } from "@/data/api/DummyFeedApi";
import { BeeceptorTosoRepository } from "@/data/repositories/BeeceptorTosoRepository";
import { fetchTodosUseCase } from "@/domain/use-cases/fetchTodos";
import { useQuery } from "@tanstack/react-query";

export function useGetTodos() {
  return useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const api = new DummyFeedApi();
      const repo = new BeeceptorTosoRepository(api);
      const usecase = new fetchTodosUseCase(repo);
      return usecase.excute();
    },
    staleTime: 5 * 60 * 1000,
  });
}
