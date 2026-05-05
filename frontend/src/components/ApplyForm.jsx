import React, { useState } from "react";

const field = { marginBottom: 16 };
const label = { display: "block", fontWeight: 600, marginBottom: 6 };
const input = {
  width: "100%",
  padding: "8px 12px",
  border: "1px solid #ccc",
  borderRadius: 6,
  fontSize: 14,
};
const btnRow = { display: "flex", gap: 12, marginTop: 8 };

export default function ApplyForm({ job, onSubmit, onCancel }) {
  const [form, setForm] = useState({ name: "", email: "", coverLetter: "" });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 24 }}>
      <h2 style={{ marginBottom: 4 }}>Apply for: {job.title}</h2>
      <p style={{ color: "#555", marginBottom: 20 }}>
        {job.company} &mdash; {job.location}
      </p>
      <form onSubmit={handleSubmit}>
        <div style={field}>
          <label style={label}>Full Name *</label>
          <input style={input} value={form.name} onChange={set("name")} required placeholder="Jane Doe" />
        </div>
        <div style={field}>
          <label style={label}>Email *</label>
          <input style={input} type="email" value={form.email} onChange={set("email")} required placeholder="jane@example.com" />
        </div>
        <div style={field}>
          <label style={label}>Cover Letter</label>
          <textarea
            style={{ ...input, height: 120, resize: "vertical" }}
            value={form.coverLetter}
            onChange={set("coverLetter")}
            placeholder="Tell us why you're a great fit..."
          />
        </div>
        <div style={btnRow}>
          <button type="submit" style={{ background: "#1a73e8", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 6, cursor: "pointer" }}>
            Submit Application
          </button>
          <button type="button" onClick={onCancel} style={{ background: "#fff", border: "1px solid #ccc", padding: "10px 24px", borderRadius: 6, cursor: "pointer" }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
