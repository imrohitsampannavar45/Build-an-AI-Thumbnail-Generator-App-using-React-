import Navbar from "../components/Navbar";

export default function MyBookings() {
  return (
    <>
      <Navbar />
      <div className="p-6 bg-gray-100 min-h-screen">
        <h2 className="text-xl font-bold mb-4">My Bookings</h2>

        <div className="bg-white p-4 rounded shadow">
          <p><strong>Train:</strong> Express 101</p>
          <p><strong>Date:</strong> 12 Jan 2026</p>
          <p className="text-green-600 font-semibold">Confirmed</p>
        </div>
      </div>
    </>
  );
}
