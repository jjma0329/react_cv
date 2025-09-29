import { useState } from "react";
import "../styles/Experience.css";

export default function Experience() {
  const [isEditing, setIsEditing] = useState(true);
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: ""
  });

  const handleChange = (e) => {
    setExp({ ...exp, [e.target.name]: e.target.value });
  };

  return (
    <div className="section">
      <h2>Practical Experience</h2>
      {isEditing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsEditing(false);
          }}
        >
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={exp.company}
            onChange={handleChange}
          />
          <input
            type="text"
            name="position"
            placeholder="Position Title"
            value={exp.position}
            onChange={handleChange}
          />
          <textarea
            name="responsibilities"
            placeholder="Main Responsibilities"
            value={exp.responsibilities}
            onChange={handleChange}
          />
          <input
            type="text"
            name="from"
            placeholder="From"
            value={exp.from}
            onChange={handleChange}
          />
          <input
            type="text"
            name="until"
            placeholder="Until"
            value={exp.until}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p><strong>Company:</strong> {exp.company}</p>
          <p><strong>Position:</strong> {exp.position}</p>
          <p><strong>Responsibilities:</strong> {exp.responsibilities}</p>
          <p><strong>From:</strong> {exp.from} – <strong>Until:</strong> {exp.until}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}
