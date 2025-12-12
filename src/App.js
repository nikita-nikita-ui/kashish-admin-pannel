import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Users from './pages/Users';
import Login from './pages/Login';
import Seller from './pages/Seller';
import AddCategory from './pages/AddCategory';
import SendNotification from './pages/SendNotification';
import Advertisement from './pages/Advertisement';  
import Settings from './pages/Settings';
import ViewProfile from './pages/ViewProfile';
// import UpdateProfile from './pages/UpdateProfile';
import OrderTracking from './pages/OrderTracking';
import CouponCode from './pages/CouponCode';
import KalkiCertified from './pages/KalkiCertified';

//  PrivateRoute component
function PrivateRoute({ children }) {
  const token = localStorage.getItem("access_token");
  return token ? children : <Navigate to="/login" replace />;
}

//  LoginRoute component (redirects logged-in users from login page)
function LoginRoute({ children }) {
  const token = localStorage.getItem("access_token");
  return token ? <Navigate to="/dashboard" replace /> : children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login page */}
        <Route path="/login" element={
          <LoginRoute>
            <Login />
          </LoginRoute>
        } />

        {/* Protected routes */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/products" element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        } />
        <Route path="/orders" element={
          <PrivateRoute>
            <Orders />
          </PrivateRoute>
        } />
        <Route path="/users" element={
          <PrivateRoute>
            <Users />
          </PrivateRoute>
        } />
        <Route path="/seller" element={
          <PrivateRoute>
            <Seller />
          </PrivateRoute>
        } />
        <Route path="/addcategory" element={
          <PrivateRoute>
            <AddCategory />
          </PrivateRoute>
        } />
        <Route path="/sendnotification" element={
          <PrivateRoute>
            <SendNotification />
          </PrivateRoute>
        } />
        <Route path="/advertisement" element={
          <PrivateRoute>
            <Advertisement />
          </PrivateRoute>
        } />
        {/* <Route path="/settings" element={
          <PrivateRoute>
            <Settings />
          </PrivateRoute>
        } /> */}
        <Route path="/view-profile" element={
          <PrivateRoute>
            <ViewProfile />
          </PrivateRoute>
        } />
        {/* <Route path="/update-profile" element={
          <PrivateRoute>
            <UpdateProfile />
          </PrivateRoute>
        } /> */}
         <Route path="/order-tracking" element={
          <PrivateRoute>
            <OrderTracking />
          </PrivateRoute>
         } />
         <Route path="/cupon-code" element={
          <PrivateRoute>
            <CouponCode/>
          </PrivateRoute>
         } />
           <Route path="/kalki-certified" element={
          <PrivateRoute>
            <KalkiCertified/>
          </PrivateRoute>
         } />

      </Routes>
    </Router>
  );
}

export default App;
