const express = require("express");
const router = express.Router();
const { jobs, applications, getNextAppId } = require("../db");

router.post("/", (req, res) => {
  const { jobId, name, email, coverLetter } = req.body;

  if (!jobId || !name || !email) {
    return res.status(400).json({ error: "jobId, name, and email are required" });
  }

  const job = jobs.find((j) => j.id === parseInt(jobId));
  if (!job) return res.status(404).json({ error: "Job not found" });

  const application = {
    id: getNextAppId(),
    jobId: parseInt(jobId),
    jobTitle: job.title,
    name,
    email,
    coverLetter: coverLetter || "",
    appliedAt: new Date().toISOString(),
  };

  applications.push(application);
  res.status(201).json(application);
});

router.get("/", (req, res) => {
  res.json(applications);
});

module.exports = router;
