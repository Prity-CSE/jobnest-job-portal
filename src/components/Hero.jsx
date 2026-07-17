import { Link } from "react-router-dom";
import heroImage from "../assets/hero-image.png";

const Hero = () => {
  return (
    <section className="bg-white dark:bg-slate-900 text-black dark:text-white py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Left Side */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Find Your{" "}
              <span className="text-blue-500">Dream Job</span> Today
            </h1>

            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300 max-w-lg">
              Discover thousands of job opportunities with all the information
              you need. Build your career with JobNest.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/jobs"
                className="bg-blue-600 px-6 py-3 rounded-lg text-white hover:bg-blue-700 transition"
              >
                Browse Jobs
              </Link>

              <Link
                to="/login"
                className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-800 transition"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <img
              src={heroImage}
              alt="Job Search Illustration"
              className="w-full max-w-sm md:max-w-md"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;