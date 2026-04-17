import { Company } from "../entities/Company";

export interface CompanyRepository {
  getAllCompanies(): Promise<Company[]>;
}
