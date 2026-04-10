import React from "react";

const ShowStudents = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🎓</div>
        <h3>No students found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  const getInitials = (name) =>
    name ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "??";

  return (
    <div className="students-grid">
      {data.map((student) => {
        const allSkills = [
          ...(student.skills?.programming || []),
          ...(student.skills?.databases || []),
          ...(student.skills?.tools || []),
        ];
        const isPlaced = student.placement_status === "Placed";

        return (
          <div key={student.student_id} className="student-card">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div className="student-avatar">
                {getInitials(student.personal_info?.full_name)}
              </div>
              <div>
                <div className="student-name">{student.personal_info?.full_name}</div>
                <div className="student-id">#{student.student_id}</div>
              </div>
            </div>

            <hr className="student-divider" />

            <div className="student-row">
              <span className="student-label">Department</span>
              <span className="student-value">{student.academic_info?.department}</span>
            </div>
            <div className="student-row">
              <span className="student-label">CGPA</span>
              <span className="student-value" style={{ color: "var(--accent)" }}>
                {student.academic_info?.cgpa}
              </span>
            </div>
            <div className="student-row">
              <span className="student-label">Backlogs</span>
              <span
                className="student-value"
                style={{ color: student.academic_info?.backlogs > 0 ? "var(--warning)" : "var(--success)" }}
              >
                {student.academic_info?.backlogs}
              </span>
            </div>
            <div className="student-row">
              <span className="student-label">Gender</span>
              <span className="student-value">{student.personal_info?.gender}</span>
            </div>

            <hr className="student-divider" />

            <div className="student-skills">
              {allSkills.slice(0, 5).map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
              {allSkills.length > 5 && (
                <span className="skill-tag">+{allSkills.length - 5}</span>
              )}
            </div>

            <div>
              <span className={`status-badge ${isPlaced ? "status-placed" : "status-not-placed"}`}>
                <span>{isPlaced ? "●" : "○"}</span>
                {student.placement_status}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ShowStudents;
