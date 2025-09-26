import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import {
  BusIcon,
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
  PhoneIcon,
  MailIcon,
  DownloadIcon,
  PrinterIcon,
  Share2Icon,
  CheckCircleIcon,
} from "lucide-react";

export function ETicket() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const ticketRef = useRef();

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/booking/${bookingId}`);
        setBooking(res.data.booking);
      } catch (err) {
        console.error("Error fetching booking:", err);
        setBooking(null);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  if (loading) return <p className="text-center py-10">Loading booking...</p>;
  if (!booking) return <p className="text-center py-10 text-red-500">Booking details not available.</p>;

  const handlePrint = () => window.print();

  const handleDownload = async () => {
    const canvas = await html2canvas(ticketRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`E-Ticket_${booking._id}.pdf`);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: "My Bus E-Ticket", text: "Here is my e-ticket", url: window.location.href })
        .catch((err) => console.log(err));
    } else alert("Sharing not supported.");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div ref={ticketRef} className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6 flex justify-between items-center">
            <div className="flex items-center">
              <BusIcon size={28} className="mr-3" />
              <div>
                <h1 className="text-2xl font-bold">E-Ticket</h1>
                <p>Bustricky.lk</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm">Booking ID</div>
              <div className="text-xl font-bold">{booking._id}</div>
            </div>
          </div>

          {/* Status */}
          <div className="bg-green-100 text-green-800 px-6 py-3 flex items-center">
            <CheckCircleIcon size={20} className="mr-2" />
            <span className="font-medium">{booking.paymentStatus === "Paid" ? "Ticket Confirmed" : "Pending Payment"}</span>
          </div>

          {/* Journey & Passenger */}
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-3">Journey Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* <div><div className="text-gray-600 text-sm">Bus</div><div className="font-medium">{booking.bus.name}</div></div> */}
              <div><div className="text-gray-600 text-sm">Date</div><div className="font-medium flex items-center"><CalendarIcon size={16} className="mr-1 text-blue-600" />{new Date(booking.date).toLocaleDateString()}</div></div>
              <div><div className="text-gray-600 text-sm">Route</div><div className="font-medium flex items-center"><MapPinIcon size={16} className="mr-1 text-blue-600" />{booking.route.from} → {booking.route.to}</div></div>
              <div><div className="text-gray-600 text-sm">Seats</div><div className="font-medium">{booking.seats.map(s => s.name).join(", ")}</div></div>
              <div><div className="text-gray-600 text-sm">Departure Time</div><div className="font-medium flex items-center"><ClockIcon size={16} className="mr-1 text-blue-600" />{booking.route.departureTime}</div></div>
              <div><div className="text-gray-600 text-sm">Arrival Time</div><div className="font-medium flex items-center"><ClockIcon size={16} className="mr-1 text-blue-600" />{booking.route.arrivalTime}</div></div>
            </div>

            <h2 className="text-lg font-semibold mb-3">Passenger Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div><div className="text-gray-600 text-sm">Name</div><div className="font-medium flex items-center"><UserIcon size={16} className="mr-1 text-blue-600" />{booking.passenger.name}</div></div>
              <div><div className="text-gray-600 text-sm">Phone</div><div className="font-medium flex items-center"><PhoneIcon size={16} className="mr-1 text-blue-600" />{booking.passenger.phone}</div></div>
              <div><div className="text-gray-600 text-sm">Email</div><div className="font-medium flex items-center"><MailIcon size={16} className="mr-1 text-blue-600" />{booking.passenger.email}</div></div>
            </div>

            <h2 className="text-lg font-semibold mb-3">Payment Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div><div className="text-gray-600 text-sm">Amount Paid</div><div className="font-medium">Rs. {booking.totalAmount.toLocaleString()}</div></div>
              <div><div className="text-gray-600 text-sm">Payment Status</div><div className="font-medium text-green-600">{booking.paymentStatus}</div></div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 justify-center">
          <button onClick={handlePrint} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"><PrinterIcon size={18} className="mr-1" /> Print</button>
          <button onClick={handleDownload} className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"><DownloadIcon size={18} className="mr-1" /> Download PDF</button>
          <button onClick={handleShare} className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"><Share2Icon size={18} className="mr-1" /> Share</button>
        </div>
      </div>
    </div>
  );
}
