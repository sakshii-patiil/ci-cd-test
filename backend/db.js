const jobs = [
  { id: 1, title: "Frontend Developer", company: "TechCorp", location: "Remote", type: "Full-time" },
  { id: 2, title: "Backend Engineer", company: "StartupXYZ", location: "New York", type: "Full-time" },
  { id: 3, title: "DevOps Engineer", company: "CloudInc", location: "San Francisco", type: "Contract" },
];

const applications = [];
let nextAppId = 1;

module.exports = { jobs, applications, getNextAppId: () => nextAppId++ };
