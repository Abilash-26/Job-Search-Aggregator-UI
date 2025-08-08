import React, { useState } from "react";
// import BookmarkButton from "./BookmarkButton";

function stripHtml(html: string) {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
}


const JobCard = ({ job }: { job: any }) => {
  const [expanded, setExpanded] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const descText = stripHtml(job.description || "");
  const descPreview = descText.length > 180 ? descText.slice(0, 180) + "..." : descText;
  // Salary display: show INR in LPA (Lakhs Per Annum) if available, else just '₹'
  let salaryDisplay = '';
  if (typeof job.salary === 'number') {
    // Convert to LPA (Lakhs Per Annum)
    salaryDisplay = `₹${(job.salary / 100000).toFixed(2)} LPA`;
  } else {
    salaryDisplay = '₹';
  }
  return (
    <div className="card job-card mb-4 border-0 shadow-sm p-2">
      <div className="d-flex flex-row align-items-start gap-3 p-3 pb-2">
        {/* Logo/Avatar */}
        {/* <div className="job-avatar-lg d-flex flex-column align-items-center justify-content-center flex-shrink-0">
          <span className="fs-2">{job.logo ? <img src={job.logo} alt="logo" style={{width:48, height:48, borderRadius:'12px'}} /> : "🏢"}</span>
          <span className="company-logo-label mt-2 text-primary fw-semibold small">{job.company}</span>
        </div> */}
        {/* Main Info */}
        <div className="flex-grow-1">
          <div className="d-flex align-items-center mb-2 gap-2">
            {/* Removed Grant and New badges */}
            <div className="ms-auto d-flex align-items-center gap-2">
              <span className="fw-bold fs-5 text-dark">{salaryDisplay}</span>
              <button className="btn btn-dark btn-sm rounded-pill px-3 ms-2">View job</button>
              <span className="icon-btn"><i className="bi bi-three-dots"></i></span>
            </div>
          </div>
          <h4 className="fw-bold mb-1 job-title-main">{job.title}</h4>
          <div className="d-flex align-items-center gap-3 mb-2 text-secondary small">
            <span><i className="bi bi-geo-alt"></i> {job.location || "Location not specified"}</span>
            {/* Removed Work anytime and 40 hrs/week */}
          </div>
          <hr className="my-2" />
          <div className="d-flex align-items-center justify-content-end">
            <button className="btn btn-link text-accent p-0 d-flex align-items-center" onClick={() => setExpanded(e => !e)}>
              <span className="me-1">Details</span>
              <i className={`bi ${expanded ? "bi-arrow-bar-right" : "bi-arrow-bar-left"}`} style={{fontSize: "1.2em"}}></i>
            </button>
          </div>
        </div>
      </div>
      {expanded && (
        <div className="job-details-expanded p-3 pt-0">
          <div className="row g-3">
            <div className="col-md-8">
              <div className="mb-2 text-secondary small"><i className="bi bi-geo-alt"></i> {job.location || "Location not specified"}</div>
              <div className="mb-2 text-secondary small"><i className="bi bi-clock"></i> {job.work_time}</div>
              <div className="mb-2 text-secondary small"><i className="bi bi-calendar"></i> {job.job_type}</div>
              <div className="mb-2 text-secondary small"><i className="bi bi-calendar-event"></i> {job.duration}</div>
              <div className="mb-2 text-secondary small"><i className="bi bi-flag"></i> {job.dates}</div>
              <div className="mb-2 text-secondary small">Posted {job.posted}</div>
              <h6 className="fw-bold mt-3 mb-2">What you’ll be working on</h6>
              <div className="text-body">
                {showFullDesc ? descText : descPreview}
                {descText.length > 180 && (
                  <button
                    className="btn btn-link text-accent p-0 ms-2"
                    style={{ fontSize: "1em" }}
                    onClick={() => setShowFullDesc(v => !v)}
                  >
                    {showFullDesc ? "Show less" : "Show more"}
                  </button>
                )}
              </div>
              <div className="mt-2 text-success fw-semibold">{job.compensation}</div>
              <div className="mt-1 text-dark fw-bold">{salaryDisplay}</div>
              <button className="btn btn-dark btn-lg rounded-pill mt-3">View job <i className="bi bi-arrow-up-right"></i></button>
            </div>
            {/* Share this job section removed */}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobCard;