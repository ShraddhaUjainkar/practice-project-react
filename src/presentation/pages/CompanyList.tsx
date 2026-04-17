import { useGetCompanies } from "@/hooks/useGetCompanies";
import { Card } from "../components/ui/Card";

const CompanyList = () => {
  const { companies, isLoading, isError } = useGetCompanies();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left sidebar — summary stats */}
      <aside className="lg:col-span-3">
        <Card>
          <p className="text-sm font-semibold text-gray-800">Companies</p>
          <p className="mt-1 text-xs text-gray-500">
            Explore companies and follow ones you're interested in.
          </p>
          <div className="mt-4 space-y-2 text-sm text-gray-700">
            <p className="flex items-center justify-between">
              <span>Total listed</span>
              <span className="font-semibold text-blue-700">
                {companies?.length ?? "—"}
              </span>
            </p>
            <p className="flex items-center justify-between">
              <span>Following</span>
              <span className="font-semibold text-blue-700">0</span>
            </p>
          </div>
        </Card>
      </aside>

      {/* Main feed — company cards */}
      <section className="lg:col-span-6">
        <div className="space-y-4">
          {isLoading && (
            <p className="text-center text-sm text-gray-500">
              Loading companies…
            </p>
          )}

          {isError && (
            <p className="text-center text-sm text-red-500">
              Failed to load companies. Please try again.
            </p>
          )}

          {companies?.map((company) => (
            <Card key={company.id}>
              <div className="flex items-center gap-4">
                {/* Company logo */}
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="h-full w-full object-contain p-1"
                  />
                </div>

                {/* Company name + industry */}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {company.name}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {company.industry}
                  </p>
                </div>
              </div>

              {/* Details row */}
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                <span>
                  📍 {company.address}, {company.country}
                </span>
                <span>
                  👥 {company.employeeCount.toLocaleString()} employees
                </span>
                <span>🌐 {company.domain}</span>
              </div>

              {/* Footer row */}
              <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                <span>CEO: {company.ceoName}</span>
                <span>
                  Market cap:{" "}
                  <span className="font-medium text-gray-700">
                    ${(company.marketCap / 1_000_000).toFixed(1)}M
                  </span>
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Right sidebar */}
      <aside className="lg:col-span-3">
        <Card>
          <p className="text-sm font-semibold">Industries</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-800">
            {Array.from(new Set(companies?.map((c) => c.industry) ?? [])).map(
              (industry) => (
                <li key={industry} className="rounded-lg bg-gray-50 px-3 py-2">
                  {industry}
                </li>
              ),
            )}
          </ul>
        </Card>
      </aside>
    </div>
  );
};

export default CompanyList;
