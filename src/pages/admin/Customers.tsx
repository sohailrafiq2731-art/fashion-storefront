import { useMemo, useState } from "react";
import { Search, Users, UserCheck, UserX, RefreshCw } from "lucide-react";
import { useGetCustomersQuery } from "../../services/api/customerApi";

function Customers() {
  const { data, isLoading, isError, refetch } = useGetCustomersQuery();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const customers = useMemo(() => {
    const allUsers = data?.data ?? [];

    return allUsers
      .filter((user) => user.role === "customer")
      .filter((user) => {
        const value = search.toLowerCase();

        return (
          user.fullName.toLowerCase().includes(value) ||
          user.email.toLowerCase().includes(value) ||
          String(user.id).includes(value)
        );
      })
      .filter((user) => {
        if (statusFilter === "all") return true;
        return user.status === statusFilter;
      });
  }, [data, search, statusFilter]);

  const allCustomers = (data?.data ?? []).filter(
    (user) => user.role === "customer",
  );

  const activeCount = allCustomers.filter(
    (user) => user.status === "active",
  ).length;

  const blockedCount = allCustomers.filter(
    (user) => user.status === "blocked",
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#202020]">Customers</h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage your registered customers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Customers"
          value={allCustomers.length}
          icon={<Users size={20} />}
        />
        <StatCard
          title="Active Customers"
          value={activeCount}
          icon={<UserCheck size={20} />}
        />
        <StatCard
          title="Blocked Customers"
          value={blockedCount}
          icon={<UserX size={20} />}
        />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#A66D70]"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#A66D70]"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="blocked">Blocked</option>
            </select>

            <button
              onClick={() => refetch()}
              className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm hover:bg-gray-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {isLoading ? (
          <p className="py-12 text-center text-sm text-gray-500">
            Loading customers...
          </p>
        ) : isError ? (
          <div className="py-12 text-center">
            <p className="text-sm text-red-500">
              Failed to load customers.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-3 text-sm font-medium text-[#A66D70]"
            >
              Try Again
            </button>
          </div>
        ) : customers.length === 0 ? (
          <p className="py-12 text-center text-sm text-gray-500">
            No customers found.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase text-gray-500">
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Phone</th>
                  <th className="px-4 py-3 font-medium">Customer ID</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-b border-gray-50 last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {customer.fullName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {customer.email}
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {customer.phone || "—"}
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      #{customer.id}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          customer.status === "active"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {new Date(customer.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <span className="text-[#A66D70]">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-semibold text-[#202020]">{value}</p>
    </div>
  );
}

export default Customers;