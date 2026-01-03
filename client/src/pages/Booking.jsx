import Navbar from "../components/Navbar";

export default function Booking() {
  return (
    <>
      <Navbar />
      <div className="p-6 bg-gray-100 min-h-screen">
        <div className="bg-white p-6 rounded shadow max-w-xl mx-auto">
          <h2 className="text-xl font-bold mb-4">Passenger Details</h2>

          <input className="border p-2 rounded w-full mb-2" placeholder="Name" />
          <input className="border p-2 rounded w-full mb-2" placeholder="Age" />
          <select className="border p-2 rounded w-full mb-4">
            <option>Male</option>
            <option>Female</option>
          </select>

          <button className="w-full bg-green-600 text-white py-2 rounded">
            Proceed to Payment
          </button>
        </div>
      </div>
    </>
  );
}
