import ManagementProduct from "../pages/admin/ManagementProduct";
import ProductForm from "../pages/admin/ProductForm";
import ProtectedRoute from "./components/ProtectedRoute";
import LayoutAdmin from "../components/layouts/LayoutAdmin";
import ManagementCategory from "../pages/admin/ManagementCategory";
import CategoryForm from "../pages/admin/CategoryForm";

const adminRoutes = [
  {
    path: "admin",
    element: (
      <ProtectedRoute>
        <LayoutAdmin />
      </ProtectedRoute>
    ),
    children: [
      { path: "products", Component: ManagementProduct },
      { path: "product/create", Component: ProductForm },
      { path: "product/edit/:id", Component: ProductForm },
      { path: "category", Component: ManagementCategory },
      { path: "category/create", Component: CategoryForm },
      { path: "category/edit/:id", Component: CategoryForm },
    ],
  },
];

export default adminRoutes;
