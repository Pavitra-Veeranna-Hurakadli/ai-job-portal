import { useEffect, useState } from "react";
import API from "../services/api";
import JobCard from "../components/JobCard";
import Navbar from "../components/Navbar";

function Jobs() {

  const [jobs,setJobs] = useState([]);

  useEffect(() => {

    fetchJobs();

  }, []);

  const fetchJobs = async () => {

    const res =
      await API.get("/jobs");

    setJobs(res.data);

  };

  return (
    <>
      <Navbar />

      <div className="p-10">

        <h1 className="text-3xl mb-5">
          Available Jobs
        </h1>

        <div className="grid gap-4">

          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
            />
          ))}

        </div>

      </div>
    </>
  );
}

export default Jobs;