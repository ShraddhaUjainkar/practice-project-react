import { CompanyRepository } from "../repositories/CompanyRepository";

export class fetchCompaniesUseCase {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async excute() {
    return this.companyRepository.getAllCompanies();
  }
}
