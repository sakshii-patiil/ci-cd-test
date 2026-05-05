import React, { useState, useEffect } from "react";
import JobList from "./components/JobList";
import ApplyForm from "./components/ApplyForm";

const styles = {
  container: { maxWidth: 800, margin: "0 auto", padding: 24 },
  header: { background: "#1a73e8", color: "#fff", padding: "16px 24px", marginBottom: 24, borderRadius: 8 },
  title: { fontSize: 28, fontWeight: 700 },
  subtitle: { opacity: 0.85, marginTop: 4 },
};

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => r.json())
      .then(setJobs)
      .catch(() => setMessage("Failed to load jobs. Is the backend running?"));
  }, []);

  const handleApply = async (formData) => {
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId: selectedJob.id, ...formData }),
    });
    if (res.ok) {
      setMessage(`Application submitted for ${selectedJob.title}!`);
      setSelectedJob(null);
    } else {
      setMessage("Failed to submit application.");
    }
  };

  return (
    <>
      <div style={styles.header}>
        <div style={styles.title}>Job Board</div>
        <div style={styles.subtitle}>Find your next opportunity</div>
      </div>
      <div style={styles.container}>
        {message && (
          <div style={{ background: "#e8f5e9", border: "1px solid #a5d6a7", padding: 12, borderRadius: 6, marginBottom: 16 }}>
            {message}
          </div>
        )}
        {selectedJob ? (
          <ApplyForm job={selectedJob} onSubmit={handleApply} onCancel={() => setSelectedJob(null)} />
        ) : (
          <JobList jobs={jobs} onApply={setSelectedJob} />
        )}
      </div>
    </>
  );
}
