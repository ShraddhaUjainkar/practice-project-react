import { BeeceptorCompanyRepository } from "@/data/repositories/BeeceptorCompanyRepository";
import { fetchCompaniesUseCase } from "@/domain/use-cases/fetchCompanies";
import { useQuery } from "@tanstack/react-query";

export function useGetCompanies() {
  const {
    data: companies,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["companies"],
    queryFn: async () => {
      const repo = new BeeceptorCompanyRepository();
      const usecase = new fetchCompaniesUseCase(repo);
      return usecase.excute();
    },
    staleTime: 5 * 60 * 1000,
  });
  return { companies, isLoading, isError };
}
