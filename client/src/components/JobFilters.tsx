import React from "react";


const JobFilters = ({ filters, setFilters }: any) => (
  <div className="card shadow-sm mb-4">
    <div className="card-body">
      <form className="row g-3 align-items-end">
        <div className="col-md-4">
          <label className="form-label fw-semibold">Role</label>
          <input
            className="form-control"
            placeholder="e.g. Frontend Developer"
            value={filters.role}
            onChange={e => setFilters((f: any) => ({ ...f, role: e.target.value }))}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">Location</label>
          <input
            className="form-control"
            placeholder="e.g. Remote, Berlin"
            value={filters.location}
            onChange={e => setFilters((f: any) => ({ ...f, location: e.target.value }))}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">Min Salary</label>
          <input
            className="form-control"
            type="number"
            placeholder="e.g. 60000"
            value={filters.salary}
            onChange={e => setFilters((f: any) => ({ ...f, salary: e.target.value }))}
          />
        </div>
      </form>
    </div>
  </div>
);

export default JobFilters;
