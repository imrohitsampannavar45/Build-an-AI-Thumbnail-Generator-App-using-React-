import Navbar from "../components/Navbar";

export default function SearchResults() {
  return (
    <>
      <Navbar />
      <div className="p-6 bg-gray-100 min-h-screen">
        <h2 className="text-xl font-bold mb-4">Available Trains</h2>

        <div className="bg-white p-4 rounded shadow mb-4">
          <div className="flex justify-between">
            <div>
              <h3 className="font-semibold">Express 101</h3>
              <p className="text-sm text-gray-500">Bangalore → Mumbai</p>
            </div>
            <div className="text-right">
              <p className="font-bold">₹1200</p>
              <button className="bg-green-600 text-white px-4 py-1 rounded mt-2">
                Book
              </button>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
