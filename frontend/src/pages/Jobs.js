import React, { useEffect, useState } from "react";
import API from "../api/api";

function Jobs({ user }) {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    if (!user?.email) return;

    fetchJobs();
    fetchAppliedJobs();
  }, [user]);

  const fetchJobs = async () => {
    try {
      const res = await API.get("/suggested-jobs", {
        params: { email: user.email },
      });

      setJobs(res.data || []);
    } catch (err) {
      console.error("Error fetching jobs", err);
    }
  };

  const fetchAppliedJobs = async () => {
    try {
      const res = await API.get("/my-applications", {
        params: { email: user.email },
      });

      setAppliedJobs(res.data.map((a) => a.job_id));
    } catch (err) {
      console.error("Error fetching applications", err);
    }
  };

  const applyJob = async (job_id) => {
    try {
      await API.post("/apply", null, {
        params: {
          email: user.email,
          job_id: job_id,
        },
      });

      // Prevent duplicate entries
      setAppliedJobs((prev) => [...new Set([...prev, job_id])]);

      alert("Applied successfully");
    } catch (err) {
      console.error("Apply failed", err);
      alert("Failed to apply");
    }
  };

  if (jobs.length === 0) {
    return <p>No jobs found.</p>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      {jobs.map((job) => (
        <div
          key={job.job_id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "6px",
            backgroundColor: "#fff",
          }}
        >
          <h4>{job.title}</h4>

          <p>
            <strong>Company:</strong> {job.company}
          </p>

          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <p>
            <strong>Match Score:</strong> {job.score}
          </p>

          {appliedJobs.includes(job.job_id) ? (
            <button
              disabled
              style={{
                padding: "6px 12px",
                backgroundColor: "#ccc",
                border: "none",
                borderRadius: "4px",
              }}
            >
              Applied ✅
            </button>
          ) : (
            <button
              onClick={() => applyJob(job.job_id)}
              style={{
                padding: "6px 12px",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Apply
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Jobs;
