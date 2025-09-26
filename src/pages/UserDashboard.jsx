import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  TicketIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  MapPinIcon,
  CalendarIcon,
  UserIcon,
  BellIcon,
  LogOutIcon,
  SearchIcon,
  SettingsIcon,
} from "lucide-react";

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = {
    name: "John Perera",
    email: "john@example.com",
    phone: "+94 77 123 4567",
    joinDate: "June 2023",
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // Replace with your backend API for fetching user bookings
        const res = await axios.get("http://localhost:5000/api/bookings/user/USER_ID");
        setBookings(res.data.bookings); // assuming backend returns { bookings: [...] }
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Passenger Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* User Profile */}
            <div className="p-6 bg-blue-600 text-white">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold mx-auto mb-4">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-semibold text-center">{user.name}</h2>
              <p className="text-blue-100 text-center">{user.email}</p>
            </div>
            {/* Navigation */}
            <nav className="p-4">
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setActiveTab("bookings")}
                    className={`w-full flex items-center p-3 rounded-md ${
                      activeTab === "bookings" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <TicketIcon size={18} className="mr-3" />
                    <span>My Bookings</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab("profile")}
                    className={`w-full flex items-center p-3 rounded-md ${
                      activeTab === "profile" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <UserIcon size={18} className="mr-3" />
                    <span>Profile</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab("notifications")}
                    className={`w-full flex items-center p-3 rounded-md ${
                      activeTab === "notifications" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <BellIcon size={18} className="mr-3" />
                    <span>Notifications</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab("settings")}
                    className={`w-full flex items-center p-3 rounded-md ${
                      activeTab === "settings" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <SettingsIcon size={18} className="mr-3" />
                    <span>Settings</span>
                  </button>
                </li>
                <li className="pt-4 border-t border-gray-200">
                  <Link to="/login" className="w-full flex items-center p-3 rounded-md text-red-600 hover:bg-red-50">
                    <LogOutIcon size={18} className="mr-3" />
                    <span>Logout</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeTab === "bookings" && (
            <div>
              <h2 className="text-xl font-semibold mb-6">My Bookings</h2>
              {loading ? (
                <p>Loading bookings...</p>
              ) : bookings.length === 0 ? (
                <div className="text-center py-8">
                  <TicketIcon size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-2">No Bookings Found</h3>
                  <p className="text-gray-500 mb-4">You haven't made any bookings yet.</p>
                  <Link
                    to="/book-seats"
                    className="inline-block px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Book a Ticket
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {bookings.map((booking) => (
                    <div key={booking._id} className="border rounded-lg overflow-hidden">
                      <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                        <div>
                          <span className="text-sm text-gray-600">Booking ID:</span>
                          <span className="ml-2 font-medium">{booking._id}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium flex items-center">
                            <CheckCircleIcon size={14} className="mr-1" />
                            {booking.paymentStatus}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                          <div className="mb-4 md:mb-0">
                            <h3 className="font-semibold text-lg">{booking.bus.name}</h3>
                            <div className="flex items-center text-gray-600 mt-1">
                              <MapPinIcon size={16} className="mr-1" />
                              <span>
                                {booking.route.from} - {booking.route.to}
                              </span>
                            </div>
                          </div>
                          <div className="mb-4 md:mb-0">
                            <div className="flex items-center">
                              <CalendarIcon size={16} className="mr-1 text-blue-600" />
                              <span>{new Date(booking.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center mt-1">
                              <ClockIcon size={16} className="mr-1 text-blue-600" />
                              <span>{booking.route.departureTime}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Seats</div>
                            <div className="font-medium">{booking.seats.map((s) => s.name).join(", ")}</div>
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t flex flex-wrap gap-2">
                          <Link
                            to={`/e-ticket/${booking._id}`}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                          >
                            View E-Ticket
                          </Link>
                          <button className="px-4 py-2 border border-red-500 text-red-600 rounded-md hover:bg-red-50 transition-colors text-sm">
                            Cancel Booking
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
