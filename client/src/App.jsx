import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import ProfilePage from './pages/ProfilePage';
import AdminLayout from './pages/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminVisitorsPage from './pages/admin/AdminVisitorsPage';

function ShopLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#fff',
                color: '#1c1917',
                border: '1px solid #ffe4e6',
                borderRadius: '14px',
                boxShadow: '0 10px 30px -12px rgba(251, 113, 133, 0.25)',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#f43f5e', secondary: '#fff' } },
            }}
          />
          <Routes>
            <Route path="/" element={<ShopLayout><HomePage /></ShopLayout>} />
            <Route path="/products" element={<ShopLayout><ProductsPage /></ShopLayout>} />
            <Route path="/products/:id" element={<ShopLayout><ProductDetailPage /></ShopLayout>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/cart" element={<ShopLayout><CartPage /></ShopLayout>} />
            <Route path="/checkout" element={<ShopLayout><CheckoutPage /></ShopLayout>} />
            <Route path="/orders" element={<ShopLayout><OrdersPage /></ShopLayout>} />
            <Route path="/orders/:id" element={<ShopLayout><OrderDetailPage /></ShopLayout>} />
            <Route path="/profile" element={<ShopLayout><ProfilePage /></ShopLayout>} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="orders" element={<AdminOrdersPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="visitors" element={<AdminVisitorsPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
