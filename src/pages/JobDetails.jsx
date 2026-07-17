import { useParams, Link } from "react-router-dom";
import jobs from "../data/jobs";

const JobDetails = () => {
  const { id } = useParams();

  const job = jobs.find(
    (job) => job.id === parseInt(id)
  );

  if (!job) {
    return (
      <h1 className="text-center text-white mt-20">
        Job Not Found
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-slate-800 rounded-xl p-8 shadow-lg">

          <h1 className="text-4xl font-bold">
            {job.title}
          </h1>

          <p className="mt-4 text-gray-300">
            🏢 {job.company}
          </p>

          <p className="mt-2 text-gray-300">
            📍 {job.location}
          </p>

          <p className="mt-2 text-blue-500 font-semibold">
            💰 {job.salary}
          </p>

          <p className="mt-2">
            Category:
            <span className="text-blue-500 ml-2">
              {job.category}
            </span>
          </p>

          <p className="mt-2">
            Type:
            <span className="bg-blue-600 px-3 py-1 rounded-full ml-2">
              {job.type}
            </span>
          </p>

          <h2 className="text-2xl font-semibold mt-8">
            Job Description
          </h2>

          <p className="mt-4 text-gray-300 leading-7">
            We are looking for a talented
            {` ${job.title} `}
            to join our team and help us build
            amazing products.
          </p>

          <button
            className="
              mt-8
              bg-blue-600
              px-6
              py-3
              rounded-lg
              hover:bg-blue-700
              transition
            "
          >
            Apply Now
          </button>

          <div className="mt-6">
            <Link
              to="/jobs"
              className="text-blue-500 hover:underline"
            >
              ← Back to Jobs
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetails;