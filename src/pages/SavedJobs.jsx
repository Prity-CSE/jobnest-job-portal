import jobs from "../data/jobs";
import JobCard from "../components/JobCard";

const SavedJobs = () => {
  const savedIds =
    JSON.parse(localStorage.getItem("savedJobs")) || [];

  const savedJobs = jobs.filter((job) =>
    savedIds.includes(job.id)
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-10">
          ❤️ Saved Jobs
        </h1>

        {savedJobs.length === 0 ? (
          <p className="text-center text-gray-400 text-lg">
            No saved jobs yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {savedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;