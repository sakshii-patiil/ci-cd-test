const express = require("express");
const cors = require("cors");

const jobsRouter = require("./routes/jobs");
const applicationsRouter = require("./routes/applications");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/jobs", jobsRouter);
app.use("/api/applications", applicationsRouter);

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
