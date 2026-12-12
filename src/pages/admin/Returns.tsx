import { useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  RotateCcw,
  Clock,
  CheckCircle2,
  PackageCheck,
} from "lucide-react";
import {
  useGetReturnsQuery,
  useUpdateReturnMutation,
  useDeleteReturnMutation,
  type ReturnStatus,
} from "../../services/api/returnApi";

const statusStyles: Record<ReturnStatus, string> = {
  requested: "bg-amber-50 text-amber-700",
  approved: "bg-blue-50 text-blue-700",
  rejected: "bg-red-50 text-red-600",
  received: "bg-purple-50 text-purple-700",
  refunded: "bg-green-50 text-green-700",
};

function Returns() {
  const { data, isLoading, isError, refetch } = useGetReturnsQuery();
  const [updateReturn, { isLoading: isUpdating }] =
    useUpdateReturnMutation();
  const [deleteReturn] = useDeleteReturnMutation();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedReturn, setSelectedReturn] = useState<number | null>(null);

  const returns = useMemo(() => {
    return (data?.data ?? [])
      .filter((item) => {
        const value = search.toLowerCase();

        return (
          String(item.id).includes(value) ||
          String(item.orderId).includes(value) ||
          String(item.userId).includes(value) ||
          item.reason.toLowerCase().includes(value)
        );
      })
      .filter((item) =>
        statusFilter === "all" ? true : item.status === statusFilter,
      );
  }, [data, search, statusFilter]);

  const allReturns = data?.data ?? [];

  const count = (status: ReturnStatus) =>
    allReturns.filter((item) => item.status === status).length;

  const handleStatusChange = async (
    id: number,
    status: ReturnStatus,
  ) => {
    try {
      await updateReturn({ id, body: { status } }).unwrap();
    } catch {
      alert("Failed to update return status.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this return?")) {
      return;
    }

    try {
      await deleteReturn(id).unwrap();
    } catch {
      alert("Failed to delete return.");
    }
  };

  const selected = allReturns.find((item) => item.id === selectedReturn);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#202020]">
          Returns & Refunds
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage customer return requests.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Returns"
          value={allReturns.length}
          icon={<RotateCcw size={20} />}
        />
        <StatCard
          title="Requested"
          value={count("requested")}
          icon={<Clock size={20} />}
        />
        <StatCard
          title="Approved"
          value={count("approved")}
          icon={<CheckCircle2 size={20} />}
        />
        <StatCard
          title="Refunded"
          value={count("refunded")}
          icon={<PackageCheck size={20} />}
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
              placeholder="Search return, order, customer..."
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
              {Object.keys(statusStyles).map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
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
            Loading returns...
          </p>
        ) : isError ? (
          <div className="py-12 text-center">
            <p className="text-sm text-red-500">
              Failed to load returns.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-3 text-sm font-medium text-[#A66D70]"
            >
              Try Again
            </button>
          </div>
        ) : returns.length === 0 ? (
          <p className="py-12 text-center text-sm text-gray-500">
            No return requests found.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase text-gray-500">
                  <th className="px-4 py-3 font-medium">Return ID</th>
                  <th className="px-4 py-3 font-medium">Order ID</th>
                  <th className="px-4 py-3 font-medium">Customer ID</th>
                  <th className="px-4 py-3 font-medium">Reason</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {returns.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-50 last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-4 text-sm font-medium text-gray-800">
                      #{item.id}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      #{item.orderId}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      #{item.userId}
                    </td>
                    <td className="max-w-[220px] truncate px-4 py-4 text-sm text-gray-600">
                      {item.reason}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedReturn(item.id)}
                          className="text-xs font-medium text-[#A66D70] hover:underline"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-xs font-medium text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#202020]">
                Return #{selected.id}
              </h2>
              <button
                onClick={() => setSelectedReturn(null)}
                className="text-sm text-gray-500 hover:text-black"
              >
                Close
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <p>Order ID: #{selected.orderId}</p>
              <p>Customer ID: #{selected.userId}</p>
              <p>Order Item ID: {selected.orderItemId ?? "—"}</p>
              <p>Reason: {selected.reason}</p>
              <p>
                Created: {new Date(selected.createdAt).toLocaleString()}
              </p>
            </div>

            <label className="mt-6 block text-sm font-medium text-gray-700">
              Update Status
            </label>
            <select
              value={selected.status}
              disabled={isUpdating}
              onChange={(e) =>
                handleStatusChange(
                  selected.id,
                  e.target.value as ReturnStatus,
                )
              }
              className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#A66D70] disabled:opacity-50"
            >
              {Object.keys(statusStyles).map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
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

export default Returns;