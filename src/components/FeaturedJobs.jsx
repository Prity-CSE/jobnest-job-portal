import jobs from "../data/jobs";
import JobCard from "./JobCard";

const FeaturedJobs = () => {
  return (
    <section className="bg-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h1 className="text-5xl font-bold text-white text-center mb-12">
          Featured Jobs
        </h1>

        {/* Job Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;