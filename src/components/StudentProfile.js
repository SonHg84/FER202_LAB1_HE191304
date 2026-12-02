function StudentProfile({ student, isOnline, onToggleStatus }) {
  const status = isOnline ? 'Online' : 'Offline';

  return (
    <section className="profile-card">
      <header className="profile-header">
        <div className="avatar-container">
          <img
            className="student-avatar"
            src={student.avatar}
            alt={`${student.fullName}'s avatar`}
            width="90"
            height="90"
          />
          <span className={`avatar-status ${isOnline ? 'avatar-online' : 'avatar-offline'}`}>
            {status}
          </span>
        </div>
        <div>
          <h1 id="student-name">{student.fullName}</h1>
          <p className="profile-description">Student Profile Card</p>
          <p>Student ID: {student.studentId}</p>
        </div>
      </header>

      <section>
        <h3 id="information-heading">Information</h3>
        <p id="information-short-description">{student.fullName}({student.studentId}) - class {student.className}, subject {student.subject}</p>
        <p><strong>Class:</strong> {student.className}</p>
        <p><strong>Subject:</strong> {student.subject}</p>
      </section>

      <section>
        <h3 id="hobbies-heading">Hobbies</h3>
        <ul className="hobby-list">
          {student.hobbies.map((hobby) => (
            <li key={hobby}>{hobby}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 id="status-heading">Current Student Status</h3>
        <p className="student-status" role="status" aria-live="polite" aria-atomic="true">
          <strong className={isOnline ? 'online' : 'offline'}>{status}</strong>
          <span>
            {isOnline ? 'Student is available now.' : 'Student is not available now.'}
          </span>
        </p>
        <button type="button" onClick={onToggleStatus}>
          Switch to {isOnline ? 'Offline' : 'Online'}
        </button>
      </section>
    </section>
  );
}

export default StudentProfile;
