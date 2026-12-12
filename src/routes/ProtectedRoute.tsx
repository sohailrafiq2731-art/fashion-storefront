import { Navigate, Outlet } from "react-router";
import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { useGetAdminDashboardQuery } from "../services/api/adminApi";
import { logout } from "../store/slices/authSlice";

function ProtectedRoute() {
  const dispatch = useAppDispatch();

  const { token, isAuthenticated } = useAppSelector(
    (state) => state.auth,
  );

  const { isLoading, isError, error } = useGetAdminDashboardQuery(
    undefined,
    { skip: !token || !isAuthenticated },
  );

  useEffect(() => {
    if (!isError) return;

    const status =
      "status" in error ? error.status : undefined;

    if (status === 401 || status === 403) {
      dispatch(logout());
    }
  }, [isError, error, dispatch]);

  if (!token || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-gray-500">Verifying admin access...</p>
      </div>
    );
  }

  if (isError) {
    const status =
      "status" in error ? error.status : undefined;

    if (status === 401 || status === 403) {
      return <Navigate to="/login" replace />;
    }

    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <p className="text-sm text-red-500">
          Unable to verify admin access.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-black px-4 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;