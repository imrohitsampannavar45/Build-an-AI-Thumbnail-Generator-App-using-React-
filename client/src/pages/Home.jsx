import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-xl">
          <h2 className="text-2xl font-bold mb-4 text-center">Search Trains</h2>

          <div className="grid grid-cols-2 gap-4">
            <input className="border p-2 rounded" placeholder="From" />
            <input className="border p-2 rounded" placeholder="To" />
            <input type="date" className="border p-2 rounded col-span-2" />
          </div>

          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Search
          </button>
        </div>
      </div>
    </>
  );
}
