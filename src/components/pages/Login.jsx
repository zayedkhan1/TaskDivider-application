import React, { useState } from 'react';

const Login = () => {
     const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // Handle login logic here
  };
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
  <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md">
    <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-left text-gray-800">
      Login
    </h2>
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* Name */}
      <div>
        <label className="block mb-1 text-left font-medium text-gray-700">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Email */}
      <div>
        <label className="block mb-1 text-left font-medium text-gray-700">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Password */}
      <div>
        <label className="block mb-1 text-left font-medium text-gray-700">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition font-semibold"
      >
        Login
      </button>
    </form>

    {/* Additional Links */}
    <p className="text-center text-gray-600 mt-4 text-sm">
      Don’t have an account?{" "}
      <a href="#" className="text-blue-600 font-medium hover:underline">
        Sign Up
      </a>
    </p>
  </div>
</div>

    );
};

export default Login;