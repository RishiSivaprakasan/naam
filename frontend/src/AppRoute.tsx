import { Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CategoriesPage from "./pages/CategoriesPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ThankYouPage from "./pages/ThankYouPage";

// ✅ Popup Controller (ONLY popup entry point)
import PopupController from "./components/PopupController";

// Admin imports
import AdminLayout from "./admin/components/AdminLayout";
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import OrdersPage from "./admin/pages/Orders";
import AdminCategoriesPage from "./admin/pages/Categories";
import AdminProductsPage from "./admin/pages/Products";
import YoutubeLinks from "./admin/pages/YoutubeLinks";
import ProtectedRoute from "./admin/components/ProtectedRoute";
import Popups from "./admin/pages/Popup";

const AppRoutes = () => {
    return (
        <>
            {/* ✅ Global Popup Manager */}
            <PopupController />

            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage categories={[]} />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/thank-you" element={<ThankYouPage />} />

                {/* Admin Login */}
                <Route path="/admin/login" element={<AdminLogin />} />

                {/* Admin Area */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<AdminDashboard />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="orders" element={<OrdersPage />} />
                    <Route path="categories" element={<AdminCategoriesPage />} />
                    <Route path="products" element={<AdminProductsPage />} />
                    <Route path="youtube" element={<YoutubeLinks />} />
                    <Route path="popups" element={<Popups />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
