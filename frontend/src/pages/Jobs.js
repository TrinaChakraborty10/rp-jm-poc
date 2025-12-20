import React, { useEffect, useState } from "react";
import API from "../api/api";

function Jobs({ user }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get("/suggested-jobs", {
      params: { email: user.email },
    }).then((res) => setJobs(res.data));
  }, [user.email]);

  const apply = async (job_id) => {
    await API.post("/apply", null, {
      params: { email: user.email, job_id },
    });
    alert("Applied successfully");
  };

  return (
    <div>
      <h3>Jobs</h3>
      {jobs.map((job) => (
        <div key={job.job_id}>
          <b>{job.title}</b> — {job.company}
          <br />
          <button onClick={() => apply(job.job_id)}>Apply</button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;