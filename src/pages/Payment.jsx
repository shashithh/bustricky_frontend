// src/pages/Payment.jsx
import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CheckCircleIcon, ChevronRightIcon, CreditCardIcon, LockIcon } from "lucide-react";
import axios from "axios";

export function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingId } = useParams();

  // Receive data from SeatSelection
  const { route, travelDate, selectedSeats, passengerDetails } = location.state || {};

  const [paymentComplete, setPaymentComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });

  if (!route || !selectedSeats || !passengerDetails) {
    return <p className="text-center py-10 text-red-500">Route or booking data not available.</p>;
  }

  const pricePerSeat = route.price || 500;
  const totalAmount = selectedSeats.length * pricePerSeat;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e) => {
    e?.preventDefault();

    if (paymentMethod === "card") {
      const { cardNumber, cardName, expiryDate, cvv } = cardDetails;
      if (!cardNumber || !cardName || !expiryDate || !cvv) {
        return alert("⚠️ Please fill in all card details");
      }
    }

    setIsProcessing(true);

    try {
      // ✅ Create booking in backend
      const res = await axios.post("http://localhost:5000/api/booking", {
        // bus: route.busId, // backend expects ObjectId of bus
        route: route._id, // backend expects ObjectId of route
        passenger: passengerDetails,
        seats: selectedSeats,
        totalAmount,
        paymentStatus: "Paid",
        date: travelDate,
      });

      const newBooking = res.data.booking;

      setTimeout(() => {
        setIsProcessing(false);
        setPaymentComplete(true);

        // ✅ Redirect to E-Ticket with real booking ID
        setTimeout(() => navigate(`/e-ticket/${newBooking._id}`), 2000);
      }, 1500);
    } catch (err) {
      console.error("Error creating booking:", err);
      setIsProcessing(false);
      alert("❌ Failed to create booking. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Complete Your Payment</h1>

      {paymentComplete ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircleIcon size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h2>
          <p className="text-gray-600">Redirecting to your e-ticket...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-6">Payment Method</h2>

            {/* Method Select */}
            <div className="mb-6 flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  className="mr-2"
                />
                <CreditCardIcon size={18} className="mr-1 text-blue-600" />
                Credit Card
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                  className="mr-2"
                />
                Cash on Pickup
              </label>
            </div>

            {paymentMethod === "card" && (
              <form onSubmit={handlePayment} className="space-y-4">
                <input
                  type="text"
                  name="cardNumber"
                  value={cardDetails.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="cardName"
                  value={cardDetails.cardName}
                  onChange={handleInputChange}
                  placeholder="Cardholder Name"
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="expiryDate"
                    value={cardDetails.expiryDate}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    name="cvv"
                    value={cardDetails.cvv}
                    onChange={handleInputChange}
                    placeholder="123"
                    maxLength={3}
                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-start text-sm text-gray-600 mt-2">
                  <LockIcon size={16} className="mr-2 text-green-600" />
                  Secure payment — your card details are encrypted.
                </div>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className={`w-full mt-4 py-3 rounded-md font-semibold flex items-center justify-center ${
                    isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {isProcessing ? "Processing..." : "Pay Now"} <ChevronRightIcon size={18} className="ml-1" />
                </button>
              </form>
            )}

            {paymentMethod === "cash" && (
              <div>
                <p className="mb-4">You will pay in cash at the bus pickup point.</p>
                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className={`w-full py-3 rounded-md font-semibold flex items-center justify-center ${
                    isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {isProcessing ? "Processing..." : "Confirm Cash Payment"} <ChevronRightIcon size={18} className="ml-1" />
                </button>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>
            <p><b>Passenger:</b> {passengerDetails.name}</p>
            <p><b>Route:</b> {route.from} → {route.to}</p>
            <p><b>Date:</b> {travelDate}</p>
            <p><b>Seats:</b> {selectedSeats.map(s => s.name).join(", ")}</p>
            <p><b>Price/Seat:</b> Rs. {pricePerSeat.toLocaleString()}</p>
            <p className="text-lg font-bold text-blue-600">Total: Rs. {totalAmount.toLocaleString()}</p>
          </div>
        </div>
      )}
    </div>
  );
}
