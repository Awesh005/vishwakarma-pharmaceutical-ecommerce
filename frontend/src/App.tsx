import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute } from './components/common/ProtectedRoute';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { SplashScreen } from './components/common/SplashScreen';
import { PageTransition } from './components/common/PageTransition';
import { Home } from './pages/customer/Home';
import { ProductListing } from './pages/customer/ProductListing';
import { ProductDetails } from './pages/customer/ProductDetails';
import { Cart } from './pages/customer/Cart';
import { Checkout } from './pages/customer/Checkout';
import { AddressSelection } from './pages/customer/AddressSelection';
import { PrescriptionUpload } from './pages/customer/PrescriptionUpload';
import { OrderReview } from './pages/customer/OrderReview';
import { Payment } from './pages/customer/Payment';
import { OrderSuccess } from './pages/customer/OrderSuccess';
import { MyOrders } from './pages/customer/MyOrders';
import { MyProfile } from './pages/customer/MyProfile';
import { OrderDetails } from './pages/customer/OrderDetails';
import { Invoice } from './pages/customer/Invoice';
import { Login } from './pages/customer/Login';
import { Signup } from './pages/customer/Signup';
import { ContactUs } from './pages/customer/ContactUs';
import { About } from './pages/customer/About';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminOrders } from './pages/admin/AdminOrders';
import { PrescriptionApproval } from './pages/admin/PrescriptionApproval';
import { AdminProducts, AdminAddProduct, AdminPayments, AdminStock, AdminCustomers, AdminReports } from './pages/admin/AdminPlaceholders';
import { WaitingForAdminApproval } from './customer/CustomerPages';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Show splash for 2.2 seconds then fade out
    const timer = setTimeout(() => {
      setFadingOut(true);
      // Remove from DOM after fade animation completes
      setTimeout(() => setShowSplash(false), 500);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
    <StoreProvider>
      {/* Splash Screen */}
      {showSplash && (
        <div className={fadingOut ? 'animate-fade-out-splash' : ''}>
          <SplashScreen />
        </div>
      )}

      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<ProductListing />} />
              <Route path="/products/spagiric-medicines" element={<ProductListing forcedCategory="Spagiric Medicine" />} />
              <Route path="/products/dilution-medicines" element={<ProductListing forcedCategory="Dilution Medicine" />} />
              <Route path="/products/compound-medicines" element={<ProductListing forcedCategory="Compound Medicine" />} />
              <Route path="/products/patient-medicines" element={<ProductListing forcedCategory="Patient Medicine" />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              {/* Protected Customer Routes */}
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
              <Route path="/address" element={<ProtectedRoute><AddressSelection /></ProtectedRoute>} />
              <Route path="/prescription" element={<ProtectedRoute><PrescriptionUpload /></ProtectedRoute>} />
              <Route path="/order-review" element={<ProtectedRoute><OrderReview /></ProtectedRoute>} />
              <Route path="/waiting-for-approval" element={<ProtectedRoute><WaitingForAdminApproval /></ProtectedRoute>} />
              <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
              <Route path="/order-success" element={<ProtectedRoute><OrderSuccess /></ProtectedRoute>} />
              <Route path="/my-profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
              <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
              <Route path="/orders/:id" element={<ProtectedRoute><OrderDetails /></ProtectedRoute>} />
              <Route path="/orders/:id/invoice" element={<ProtectedRoute><Invoice /></ProtectedRoute>} />
              <Route path="/orders/:orderId/upload-prescription" element={<ProtectedRoute><PrescriptionUpload /></ProtectedRoute>} />

              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/contact" element={<ContactUs />} />

              {/* Protected Admin Routes */}
              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
              <Route path="/admin/add-product" element={<AdminRoute><AdminAddProduct /></AdminRoute>} />
              <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
              <Route path="/admin/prescriptions" element={<AdminRoute><PrescriptionApproval /></AdminRoute>} />
              <Route path="/admin/payments" element={<AdminRoute><AdminPayments /></AdminRoute>} />
              <Route path="/admin/stock" element={<AdminRoute><AdminStock /></AdminRoute>} />
              <Route path="/admin/customers" element={<AdminRoute><AdminCustomers /></AdminRoute>} />
              <Route path="/admin/reports" element={<AdminRoute><AdminReports /></AdminRoute>} />
            </Routes>
          </PageTransition>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </StoreProvider>
    </AuthProvider>
  );
}
