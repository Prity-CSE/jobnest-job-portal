import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useEffect, useState } from "react";

const JobCard = ({ job }) => {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const jobs =
      JSON.parse(localStorage.getItem("savedJobs")) || [];
    setSavedJobs(jobs);
  }, []);

  const isBookmarked = savedJobs.includes(job.id);

  const handleBookmark = () => {
    let updatedJobs;

    if (isBookmarked) {
      updatedJobs = savedJobs.filter(
        (id) => id !== job.id
      );
    } else {
      updatedJobs = [...savedJobs, job.id];
    }

    setSavedJobs(updatedJobs);
    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updatedJobs)
    );
  };

  return (
    <div
      className="
        bg-white
        dark:bg-slate-800
        text-black
        dark:text-white
        rounded-xl
        p-6
        shadow-lg
        hover:-translate-y-2
        hover:shadow-2xl
        transition-all
        duration-300
        border
        border-gray-200
        dark:border-slate-700
        relative
      "
    >
      {/* Bookmark */}
      <button
        onClick={handleBookmark}
        className="absolute top-5 right-5 text-red-500 text-xl"
      >
        {isBookmarked ? (
          <FaHeart />
        ) : (
          <FaRegHeart />
        )}
      </button>

      <h2 className="text-2xl font-bold">
        {job.title}
      </h2>

      <p className="mt-2 text-gray-600 dark:text-gray-300">
        {job.company}
      </p>

      <p className="mt-2 text-sm text-blue-500 font-medium">
        {job.category}
      </p>

      <p className="mt-3 text-gray-600 dark:text-gray-300">
        📍 {job.location}
      </p>

      <p className="mt-2 text-blue-500 font-semibold">
        💰 {job.salary}
      </p>

      <p className="mt-2 inline-block bg-blue-100 dark:bg-slate-700 px-3 py-1 rounded-full text-sm">
        {job.type}
      </p>

      <Link
        to={`/jobs/${job.id}`}
        className="
          inline-block
          mt-6
          bg-blue-600
          text-white
          px-5
          py-2
          rounded-lg
          hover:bg-blue-700
          transition
        "
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;