import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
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
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<ProductListing />} />
              <Route path="/products/spagiric-medicines" element={<ProductListing forcedCategory="Spagiric Medicine" />} />
              <Route path="/products/dilution-medicines" element={<ProductListing forcedCategory="Dilution Medicine" />} />
              <Route path="/products/compound-medicines" element={<ProductListing forcedCategory="Compound Medicine" />} />
              <Route path="/products/patient-medicines" element={<ProductListing forcedCategory="Patient Medicine" />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/address" element={<AddressSelection />} />
              <Route path="/prescription" element={<PrescriptionUpload />} />
              <Route path="/order-review" element={<OrderReview />} />
              <Route path="/waiting-for-approval" element={<WaitingForAdminApproval />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/my-profile" element={<MyProfile />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/orders/:id" element={<OrderDetails />} />
              <Route path="/orders/:orderId/upload-prescription" element={<PrescriptionUpload />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/products" element={<AdminProducts />} />
              <Route path="/admin/add-product" element={<AdminAddProduct />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/admin/prescriptions" element={<PrescriptionApproval />} />
              <Route path="/admin/payments" element={<AdminPayments />} />
              <Route path="/admin/stock" element={<AdminStock />} />
              <Route path="/admin/customers" element={<AdminCustomers />} />
              <Route path="/admin/reports" element={<AdminReports />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}
