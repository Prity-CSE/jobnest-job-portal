import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex justify-center items-center">
      <div className="bg-slate-800 p-10 rounded-xl text-center">
        <h1 className="text-4xl font-bold">
          Welcome to Dashboard
        </h1>

        <p className="mt-5 text-gray-300">
          Logged in as: {user}
        </p>

        <button
          onClick={handleLogout}
          className="mt-8 bg-red-600 px-6 py-3 rounded-lg"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;