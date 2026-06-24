function JobCard({ job }) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-bold">{job.title}</h2>

      <p>{job.company}</p>

      <p>{job.location}</p>

      <button className="bg-blue-500 text-white px-4 py-2 mt-3 rounded">
        Apply
      </button>
    </div>
  );
}

export default JobCard;