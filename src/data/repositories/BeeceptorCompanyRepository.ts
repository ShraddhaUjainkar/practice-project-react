import { CompanyRepository } from "@/domain/repositories/CompanyRepository";
import { Company } from "@/domain/entities/Company";

export class BeeceptorCompanyRepository implements CompanyRepository {
  private url = "https://dummy-json.mock.beeceptor.com/companies";
  async getAllCompanies(): Promise<Company[]> {
    const response = await fetch(this.url);
    if (!response.ok) {
      throw new Error("Failed to fetch companies");
    }
    return response.json();
  }
}
