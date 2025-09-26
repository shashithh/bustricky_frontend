import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { App } from './App';
import { Home } from './pages/Home';
import { TrackBus } from './pages/TrackBus';
import { BookSeats } from './pages/BookSeats';
import { RoutesPage } from './pages/RoutesPage';
import { Support } from './pages/Support';
import { Login } from './pages/Login';
import { SelectUserType } from './pages/SelectUserType';
import { UserSignup } from './pages/UserSignup';
import { DriverSignup } from './pages/DriverSignup';
import { UserDashboard } from './pages/UserDashboard';
import { DriverDashboard } from './pages/DriverDashboard';
import { SeatSelection } from './pages/SeatSelection';
import { Payment } from './pages/Payment';
import { BookingDetails } from './pages/BookingDetails';
import { ETicket } from './pages/ETicket';
import { AuthProvider } from './context/AuthContext';

// Admin imports
import { AdminDashboard } from './admin/AdminDashboard';
import { AdminRoutes } from './admin/AdminRoutes';

export function AppRouter() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Main app */}
          <Route path="/" element={<App />}>
            <Route index element={<Home />} />
            <Route path="track-bus" element={<TrackBus />} />
            <Route path="book-seats" element={<BookSeats />} />
            <Route path="routes" element={<RoutesPage />} />
            <Route path="support" element={<Support />} />
            <Route path="login" element={<Login />} />
            <Route path="select-user-type" element={<SelectUserType />} />
            <Route path="user-signup" element={<UserSignup />} />
            <Route path="driver-signup" element={<DriverSignup />} />
            <Route path="user-dashboard" element={<UserDashboard />} />
            <Route path="driver-dashboard" element={<DriverDashboard />} />

            {/* Updated SeatSelection route to accept routeId instead of busId */}
            <Route path="seat-selection/:routeId" element={<SeatSelection />} />

            <Route path="payment/:bookingId" element={<Payment />} />
            <Route path="booking-details/:bookingId" element={<BookingDetails />} />
            <Route path="e-ticket/:bookingId" element={<ETicket />} />
          </Route>

          {/* Admin section */}
          <Route path="admin">
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="routes" element={<AdminRoutes />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
