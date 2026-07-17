import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Fake Login
    localStorage.setItem("user", formData.email);

    alert("Login Successful!");

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center px-6">
      <div className="bg-slate-800 p-8 rounded-xl w-full max-w-md shadow-lg">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Login to JobNest
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg outline-none"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 rounded-lg outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 py-3 rounded-lg text-white hover:bg-blue-700 duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-gray-400 text-center mt-5">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-500 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;