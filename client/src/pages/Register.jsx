export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-3"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border p-3 rounded mb-4"
        />

        <button className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700">
          Register
        </button>

        <p className="text-center text-sm mt-4 text-gray-600">
          Already have an account? <span className="text-blue-600">Login</span>
        </p>
      </div>
    </div>
  );
}
