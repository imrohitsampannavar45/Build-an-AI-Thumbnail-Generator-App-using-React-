import Navbar from "../components/Navbar";

export default function TrainDetails() {
  return (
    <>
      <Navbar />
      <div className="p-6 bg-gray-100 min-h-screen">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold">Express 101</h2>
          <p className="text-gray-600">Bangalore → Mumbai</p>

          <div className="mt-4">
            <h3 className="font-semibold">Available Coaches</h3>
            <ul className="mt-2 space-y-2">
              <li className="border p-2 rounded flex justify-between">
                Sleeper <span>₹800</span>
              </li>
              <li className="border p-2 rounded flex justify-between">
                AC <span>₹1200</span>
              </li>
            </ul>
          </div>

          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded">
            Continue Booking
          </button>
        </div>
      </div>
    </>
  );
}
