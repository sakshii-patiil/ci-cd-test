import React from "react";

const card = {
  background: "#fff",
  border: "1px solid #e0e0e0",
  borderRadius: 8,
  padding: 20,
  marginBottom: 16,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const badge = {
  display: "inline-block",
  background: "#e3f2fd",
  color: "#1565c0",
  padding: "2px 10px",
  borderRadius: 12,
  fontSize: 12,
  marginTop: 6,
};

const btn = {
  background: "#1a73e8",
  color: "#fff",
  border: "none",
  padding: "8px 18px",
  borderRadius: 6,
  cursor: "pointer",
  fontSize: 14,
};

export default function JobList({ jobs, onApply }) {
  if (!jobs.length) return <p>No jobs available.</p>;

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>Open Positions ({jobs.length})</h2>
      {jobs.map((job) => (
        <div key={job.id} style={card}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 18 }}>{job.title}</div>
            <div style={{ color: "#555", marginTop: 4 }}>
              {job.company} &mdash; {job.location}
            </div>
            <span style={badge}>{job.type}</span>
          </div>
          <button style={btn} onClick={() => onApply(job)}>
            Apply
          </button>
        </div>
      ))}
    </div>
  );
}
