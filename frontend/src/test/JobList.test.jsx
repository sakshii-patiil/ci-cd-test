import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import JobList from "../components/JobList";

const mockJobs = [
  { id: 1, title: "Frontend Developer", company: "TechCorp", location: "Remote", type: "Full-time" },
  { id: 2, title: "Backend Engineer", company: "StartupXYZ", location: "New York", type: "Full-time" },
];

describe("JobList", () => {
  it("renders job titles", () => {
    render(<JobList jobs={mockJobs} onApply={() => {}} />);
    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
    expect(screen.getByText("Backend Engineer")).toBeInTheDocument();
  });

  it("shows empty message when no jobs", () => {
    render(<JobList jobs={[]} onApply={() => {}} />);
    expect(screen.getByText("No jobs available.")).toBeInTheDocument();
  });

  it("calls onApply when Apply is clicked", () => {
    const onApply = vi.fn();
    render(<JobList jobs={mockJobs} onApply={onApply} />);
    fireEvent.click(screen.getAllByText("Apply")[0]);
    expect(onApply).toHaveBeenCalledWith(mockJobs[0]);
  });
});
