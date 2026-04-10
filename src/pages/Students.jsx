import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStudents } from "../redux/slice";
import ShowStudents from "../components/ShowStudents";

const PAGE_SIZE = 9;

const Students = () => {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.placementsRed);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterDept, setFilterDept] = useState("All");

  useEffect(() => {
    dispatch(getStudents());
  }, []);

  const students = data.data.students || [];

  const departments = useMemo(() => {
    const depts = [...new Set(students.map((s) => s.academic_info?.department).filter(Boolean))];
    return depts.sort();
  }, [students]);

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const name = s.personal_info?.full_name?.toLowerCase() || "";
      const skills = [
        ...(s.skills?.programming || []),
        ...(s.skills?.databases || []),
        ...(s.skills?.tools || []),
      ].join(" ").toLowerCase();
      const matchSearch = !search || name.includes(search.toLowerCase()) || skills.includes(search.toLowerCase()) || s.student_id?.toString().includes(search);
      const matchStatus = filterStatus === "All" || s.placement_status === filterStatus;
      const matchDept = filterDept === "All" || s.academic_info?.department === filterDept;
      return matchSearch && matchStatus && matchDept;
    });
  }, [students, search, filterStatus, filterDept]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const handleFilter = (type, val) => {
    setPage(0);
    if (type === "status") setFilterStatus(val);
    if (type === "dept") setFilterDept(val);
  };

  const placedCount = students.filter((s) => s.placement_status === "Placed").length;

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header page-header-row">
          <div>
            <h2>Students</h2>
            <p>Manage and track student placement records</p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🎓</div>
            <div className="stat-value">{students.length}</div>
            <div className="stat-label">Total Students</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-value" style={{ color: "var(--success)" }}>{placedCount}</div>
            <div className="stat-label">Placed</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-value" style={{ color: "var(--warning)" }}>{students.length - placedCount}</div>
            <div className="stat-label">Unplaced</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-value" style={{ color: "var(--accent)" }}>
              {students.length ? Math.round((placedCount / students.length) * 100) : 0}%
            </div>
            <div className="stat-label">Placement Rate</div>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by name, skill, ID..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            />
          </div>

          <select
            className="form-select"
            style={{ width: "auto", minWidth: "140px" }}
            value={filterStatus}
            onChange={(e) => handleFilter("status", e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Placed">Placed</option>
            <option value="Not Placed">Not Placed</option>
          </select>

          <select
            className="form-select"
            style={{ width: "auto", minWidth: "160px" }}
            value={filterDept}
            onChange={(e) => handleFilter("dept", e.target.value)}
          >
            <option value="All">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {data.isLoading ? (
          <div className="loader-screen" style={{ minHeight: "300px" }}>
            <div className="loader-spinner"></div>
            <p className="loader-text">Fetching students...</p>
          </div>
        ) : (
          <>
            <ShowStudents data={paged} />

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="pagination-btn"
                  disabled={page === 0}
                  onClick={() => setPage((p) => p - 1)}
                  style={{ opacity: page === 0 ? 0.4 : 1, cursor: page === 0 ? "not-allowed" : "pointer" }}
                >
                  ← Prev
                </button>
                <span className="pagination-info">
                  Page {page + 1} / {totalPages} &nbsp;·&nbsp; {filtered.length} results
                </span>
                <button
                  className="pagination-btn"
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                  style={{ opacity: page >= totalPages - 1 ? 0.4 : 1, cursor: page >= totalPages - 1 ? "not-allowed" : "pointer" }}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Students;
