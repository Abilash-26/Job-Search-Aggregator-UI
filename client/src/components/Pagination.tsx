import React from "react";


const Pagination = ({ page, setPage, total, pageSize }: any) => {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;
  return (
    <nav className="d-flex justify-content-center mt-4">
      <ul className="pagination pagination-lg">
        <li className={`page-item${page === 1 ? " disabled" : ""}`}>
          <button className="page-link" onClick={() => setPage(page - 1)}>Prev</button>
        </li>
        {[...Array(totalPages)].map((_, i) => (
          <li key={i} className={`page-item${page === i + 1 ? " active" : ""}`}>
            <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
          </li>
        ))}
        <li className={`page-item${page === totalPages ? " disabled" : ""}`}>
          <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
