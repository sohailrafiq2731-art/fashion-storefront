import { useMemo, useState } from "react";
import {
  Search,
  Star,
  CheckCircle2,
  XCircle,
  Trash2,
  LoaderCircle,
  MessageSquare,
} from "lucide-react";

import {
  useGetReviewsQuery,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} from "../../services/api/reviewApi";

function Reviews() {
  const { data, isLoading, isError, refetch } = useGetReviewsQuery();

  const [updateReview, { isLoading: isUpdating }] =
    useUpdateReviewMutation();

  const [deleteReview, { isLoading: isDeleting }] =
    useDeleteReviewMutation();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");

  const reviews = data?.data ?? [];

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesSearch =
        String(review.id).includes(search) ||
        String(review.productId).includes(search) ||
        String(review.userId).includes(search) ||
        (review.comment ?? "").toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "approved" && review.isApproved) ||
        (filter === "pending" && !review.isApproved);

      return matchesSearch && matchesFilter;
    });
  }, [reviews, search, filter]);

  const approvedCount = reviews.filter((review) => review.isApproved).length;
  const pendingCount = reviews.length - approvedCount;

  const handleApproval = async (id: number, isApproved: boolean) => {
    setMessage("");

    try {
      await updateReview({
        id,
        body: { isApproved: !isApproved },
      }).unwrap();

      setMessage(
        !isApproved ? "Review approved successfully." : "Review approval removed.",
      );
    } catch {
      setMessage("Failed to update review.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    setMessage("");

    try {
      await deleteReview(id).unwrap();
      setMessage("Review deleted successfully.");
    } catch {
      setMessage("Failed to delete review.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Store Management / Reviews</p>
        <h1 className="mt-1 text-2xl font-bold text-[#202020] dark:text-white">
          Reviews & Ratings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage customer product reviews.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm dark:border-gray-700 dark:bg-[#202020]">
          {message}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Reviews" value={reviews.length} />
        <StatCard title="Approved" value={approvedCount} />
        <StatCard title="Pending Approval" value={pendingCount} />
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-[#202020] sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search review, product or customer ID..."
            className="w-full rounded-lg border border-gray-200 bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#A66D70] dark:border-gray-700"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-[#202020]"
        >
          <option value="all">All Reviews</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-[#202020]">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoaderCircle className="animate-spin text-[#A66D70]" size={30} />
          </div>
        ) : isError ? (
          <div className="space-y-3 py-14 text-center">
            <p className="text-sm text-red-500">
              Failed to load reviews from backend.
            </p>
            <button
              onClick={() => refetch()}
              className="rounded-lg bg-[#A66D70] px-4 py-2 text-sm text-white"
            >
              Retry
            </button>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="py-16 text-center">
            <MessageSquare className="mx-auto mb-3 text-gray-400" size={35} />
            <p className="font-medium text-gray-600 dark:text-gray-300">
              No reviews found
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-[#292929]">
                <tr>
                  <th className="px-5 py-4">Review</th>
                  <th className="px-5 py-4">Customer ID</th>
                  <th className="px-5 py-4">Product ID</th>
                  <th className="px-5 py-4">Rating</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredReviews.map((review) => (
                  <tr key={review.id}>
                    <td className="max-w-xs px-5 py-4">
                      <p className="font-semibold">Review #{review.id}</p>
                      <p className="mt-1 truncate text-gray-500">
                        {review.comment || "No comment"}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </td>

                    <td className="px-5 py-4">{review.userId}</td>
                    <td className="px-5 py-4">{review.productId}</td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Star size={15} className="fill-amber-400 text-amber-400" />
                        {review.rating}/5
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          review.isApproved
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {review.isApproved ? "Approved" : "Pending"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() =>
                            handleApproval(review.id, review.isApproved)
                          }
                          disabled={isUpdating}
                          title={
                            review.isApproved ? "Remove approval" : "Approve review"
                          }
                          className="rounded-lg border border-gray-200 p-2 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-700"
                        >
                          {review.isApproved ? (
                            <XCircle size={17} className="text-amber-500" />
                          ) : (
                            <CheckCircle2 size={17} className="text-green-600" />
                          )}
                        </button>

                        <button
                          onClick={() => handleDelete(review.id)}
                          disabled={isDeleting}
                          title="Delete review"
                          className="rounded-lg border border-red-200 p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={17} />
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
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-[#202020]">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}

export default Reviews;