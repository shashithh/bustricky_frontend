import React, { useEffect, useState } from 'react';
import { MapIcon, SearchIcon, ClockIcon, TruckIcon, InfoIcon } from 'lucide-react';
import { routes, buses } from '../utils/mockData';
export function TrackBus() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBus, setSelectedBus] = useState(null);
  const [busLocation, setBusLocation] = useState(null);
  // Simulate bus tracking
  useEffect(() => {
    if (selectedBus) {
      // Simulate a bus location somewhere between the origin and destination
      const busLocationData = {
        busId: selectedBus.id,
        location: 'Halfway between ' + selectedBus.route.from + ' and ' + selectedBus.route.to,
        lastUpdated: new Date().toLocaleTimeString(),
        estimatedArrival: selectedBus.arrivalTime,
        status: 'On Time',
        speed: '65 km/h',
        nextStop: 'Warakapola Bus Station',
        distanceToDestination: '58 km'
      };
      setBusLocation(busLocationData);
    }
  }, [selectedBus]);
  const handleSearch = () => {
    // In a real app, this would search for buses by ID, route, etc.
    // For now, just select the first bus
    if (searchQuery && buses.length > 0) {
      setSelectedBus(buses[0]);
    }
  };
  const handleBusSelect = bus => {
    setSelectedBus(bus);
  };
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Track Your Bus</h1>
      <div className="max-w-3xl mx-auto mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-2">
                Enter Bus Number or Route
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon size={18} className="text-gray-500" />
                </div>
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Bus number, route, or booking ID" />
              </div>
            </div>
            <div className="flex items-end">
              <button onClick={handleSearch} className="w-full md:w-auto bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors">
                Track
              </button>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-medium mb-3">Popular Routes</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {routes.slice(0, 3).map(route => <button key={route.id} onClick={() => setSearchQuery(`${route.from} - ${route.to}`)} className="p-3 border border-gray-200 rounded-md hover:bg-blue-50 hover:border-blue-300 transition-colors text-left">
                  <div className="font-medium">
                    {route.from} - {route.to}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {route.distance}
                  </div>
                </button>)}
            </div>
          </div>
        </div>
      </div>
      {!selectedBus ? <div className="max-w-5xl mx-auto">
          <h2 className="text-xl font-semibold mb-6">
            Available Buses for Tracking
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {buses.map(bus => <div key={bus.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleBusSelect(bus)}>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold flex items-center">
                        <TruckIcon size={18} className="mr-2 text-blue-600" />
                        {bus.name}
                      </h3>
                      <p className="text-gray-600 mt-1">Bus #{bus.id}</p>
                    </div>
                    <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      Active
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center text-gray-700 mb-2">
                      <MapIcon size={16} className="mr-2" />
                      <span>
                        {bus.route.from} - {bus.route.to}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <ClockIcon size={16} className="mr-2" />
                      <span>
                        Departure: {bus.departureTime} | Arrival:{' '}
                        {bus.arrivalTime}
                      </span>
                    </div>
                  </div>
                  <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors" onClick={() => handleBusSelect(bus)}>
                    Track This Bus
                  </button>
                </div>
              </div>)}
          </div>
        </div> : <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="bg-blue-600 text-white p-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold flex items-center">
                  <TruckIcon size={24} className="mr-2" />
                  {selectedBus.name} (Bus #{selectedBus.id})
                </h2>
                <button onClick={() => setSelectedBus(null)} className="px-3 py-1 border border-white rounded-md hover:bg-blue-700 transition-colors">
                  Change Bus
                </button>
              </div>
              <p className="mt-2">
                {selectedBus.route.from} - {selectedBus.route.to}
              </p>
            </div>
            {busLocation && <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Map Placeholder */}
                  <div className="bg-gray-200 rounded-md h-64 flex items-center justify-center">
                    <div className="text-center">
                      <MapIcon size={48} className="mx-auto text-gray-400 mb-2" />
                      <p className="text-gray-600">Map View</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Bus location visualization would appear here
                      </p>
                    </div>
                  </div>
                  {/* Bus Details */}
                  <div>
                    <h3 className="font-semibold text-lg mb-4">
                      Current Status
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Current Location:</span>
                        <span className="font-medium">
                          {busLocation.location}
                        </span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Last Updated:</span>
                        <span className="font-medium">
                          {busLocation.lastUpdated}
                        </span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Status:</span>
                        <span className="font-medium text-green-600">
                          {busLocation.status}
                        </span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Current Speed:</span>
                        <span className="font-medium">{busLocation.speed}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Next Stop:</span>
                        <span className="font-medium">
                          {busLocation.nextStop}
                        </span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">
                          Distance to Destination:
                        </span>
                        <span className="font-medium">
                          {busLocation.distanceToDestination}
                        </span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">
                          Estimated Arrival:
                        </span>
                        <span className="font-medium">
                          {busLocation.estimatedArrival}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 bg-blue-50 p-4 rounded-md flex items-start">
                  <InfoIcon size={20} className="text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-blue-800">
                      Live Tracking Information
                    </h4>
                    <p className="text-blue-700 text-sm mt-1">
                      This page automatically refreshes every 30 seconds to
                      provide you with the most up-to-date location information.
                      You can also check for bus delays, estimated arrival
                      times, and current bus status.
                    </p>
                  </div>
                </div>
              </div>}
          </div>
          {/* Journey Details */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 border-b">
              <h3 className="font-semibold text-lg">Journey Details</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Departure</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium">
                        {selectedBus.route.from} Bus Terminal
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">
                        {selectedBus.departureTime}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Arrival</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium">
                        {selectedBus.route.to} Bus Terminal
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estimated Time:</span>
                      <span className="font-medium">
                        {selectedBus.arrivalTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t">
                <h4 className="font-medium mb-3">Bus Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bus Type:</span>
                      <span className="font-medium">{selectedBus.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Available Seats:</span>
                      <span className="font-medium">
                        {selectedBus.availableSeats} / {selectedBus.totalSeats}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Facilities:</span>
                      <span className="font-medium">
                        {selectedBus.facilities.join(', ')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ticket Price:</span>
                      <span className="font-medium">
                        Rs. {selectedBus.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>}
    </div>;
}