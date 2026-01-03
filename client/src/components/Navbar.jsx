export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between">
      <h1 className="text-xl font-bold">TrainBook</h1>
      <div className="space-x-4">
        <a href="/" className="hover:underline">Home</a>
        <a href="/login" className="hover:underline">Login</a>
        <a href="/my-bookings" className="hover:underline">My Bookings</a>
      </div>
    </nav>
  );
}
