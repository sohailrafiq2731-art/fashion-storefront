import { Navigate, Route, Routes } from "react-router";

import AdminLayout from "../layouts/admin/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Products from "../pages/admin/Products";
import AddProduct from "../pages/admin/AddProduct";
import Categories from "../pages/admin/Categories";
import Inventory from "../pages/admin/Inventory";
import Orders from "../pages/admin/Orders";
import Customers from "../pages/admin/Customers";
import Returns from "../pages/admin/Returns";
import Coupons from "../pages/admin/Coupons";
import Reviews from "../pages/admin/Reviews";
import Analytics from "../pages/admin/Analytics";
import FeaturedProducts from "../pages/admin/FeaturedProducts";
import Settings from "../pages/admin/Settings";
import StoreContent from "../pages/admin/StoreContent";
import HelpSupport from "../pages/admin/HelpSupport";
import ProtectedRoute from "./ProtectedRoute";

function AdminRoutes() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="categories" element={<Categories />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="returns" element={<Returns />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="featured-products" element={<FeaturedProducts />} />
          <Route path="settings" element={<Settings />} />
          <Route path="store-content" element={<StoreContent />} />
          <Route path="help" element={<HelpSupport />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AdminRoutes;