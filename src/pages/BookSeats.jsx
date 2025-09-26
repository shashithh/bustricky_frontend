// src/pages/BookSeats.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BusIcon, ClockIcon, MapPinIcon, WifiIcon, UsbIcon, BatteryChargingIcon, AlignJustifyIcon, SearchIcon } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export function BookSeats() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [fromLocation, setFromLocation] = useState(searchParams.get('from') || '');
  const [toLocation, setToLocation] = useState(searchParams.get('to') || '');
  const [date, setDate] = useState('');
  const [routes, setRoutes] = useState([]);
  const [locations, setLocations] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  // Fetch routes from backend
  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/routes');
        setRoutes(res.data);

        // Extract unique "from" and "to" locations
        const uniqueLocations = [...new Set(res.data.flatMap(r => [r.from, r.to]))];
        setLocations(uniqueLocations);
      } catch (err) {
        console.error('Error fetching routes:', err);
      }
    };

    fetchRoutes();
  }, []);

  // Check authentication and auto-search if URL has params
  useEffect(() => {
    if (!isAuthenticated) {
      alert('Please login to book seats');
      navigate('/login');
      return;
    }

    if (fromLocation && toLocation && date) {
      handleSearch();
    }
  }, [isAuthenticated]);

  const handleSearch = () => {
    if (!fromLocation || !toLocation || !date) {
      alert('Please fill all the fields');
      return;
    }

    // Filter routes for the selected locations
    const filteredRoutes = routes.filter(r => r.from === fromLocation && r.to === toLocation);
    setSearchResults(filteredRoutes);
    setHasSearched(true);
  };

  const handleSelectBus = (route) => {
    navigate(`/seat-selection/${route.routeId}?date=${date}`, {
      state: { route }
    });
  };

  const renderFacilityIcons = (facilities = []) => (
    <div className="flex space-x-2">
      {facilities.includes('AC') && <BatteryChargingIcon size={16} className="text-blue-600" title="AC" />}
      {facilities.includes('WiFi') && <WifiIcon size={16} className="text-blue-600" title="WiFi" />}
      {facilities.includes('USB Charging') && <UsbIcon size={16} className="text-blue-600" title="USB Charging" />}
      {facilities.includes('Reclining Seats') && <AlignJustifyIcon size={16} className="text-blue-600" title="Reclining Seats" />}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Book Your Bus Seats</h1>

      {/* Search Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* From */}
          <div>
            <label className="block text-gray-700 font-medium">From</label>
            <select
              value={fromLocation}
              onChange={e => setFromLocation(e.target.value)}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select departure location</option>
              {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          {/* To */}
          <div>
            <label className="block text-gray-700 font-medium">To</label>
            <select
              value={toLocation}
              onChange={e => setToLocation(e.target.value)}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select arrival location</option>
              {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-gray-700 font-medium">Date</label>
            <input
              type="date"
              min={today}
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center"
            >
              <SearchIcon size={18} className="mr-2" /> Search Buses
            </button>
          </div>
        </div>
      </div>

      {/* Search Results */}
      {hasSearched && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            {searchResults.length > 0
              ? `Available Buses from ${fromLocation} to ${toLocation}`
              : `No buses found for ${fromLocation} to ${toLocation}`}
          </h2>

          {searchResults.length > 0 ? (
            <div className="space-y-4">
              {searchResults.map(route => (
                <div key={route.routeId} className="bg-white rounded-lg shadow-md p-6 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold flex items-center">
                      <BusIcon size={20} className="mr-2 text-blue-600" />
                      {route.from} → {route.to}
                    </h3>
                    <p className="text-gray-600 mt-1">Distance: {route.distance} km | Duration: {route.duration} hrs</p>
                    <p className="text-gray-600 mt-1">Price: Rs. {route.price.toLocaleString()}</p>
                    {renderFacilityIcons(route.facilities)}
                  </div>
                  <button
                    onClick={() => handleSelectBus(route)}
                    className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                  >
                    Select Seats
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-600">No buses available. Please try a different route or date.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
