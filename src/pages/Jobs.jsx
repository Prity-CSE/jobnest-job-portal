import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import jobsData from "../data/jobs";
import JobCard from "../components/JobCard";

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");

  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch = job.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category
      ? job.category === category
      : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-10">
          {category ? `${category} Jobs` : "All Jobs"}
        </h1>

        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            md:w-1/2
            mx-auto
            block
            p-3
            rounded-lg
            text-black
          "
        />

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <p className="text-center col-span-3 text-gray-400">
              No jobs found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;