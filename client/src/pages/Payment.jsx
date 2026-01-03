import Navbar from "../components/Navbar";

export default function Payment() {
  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-6 rounded shadow w-96">
          <h2 className="text-xl font-bold mb-4">Payment</h2>
          <p>Total Amount: <strong>₹1200</strong></p>

          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded">
            Pay Now
          </button>
        </div>
      </div>
    </>
  );
}
