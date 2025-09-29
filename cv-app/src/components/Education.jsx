import { useState } from "react";
import "../styles/Education.css";

export default function Education() {
  const [isEditing, setIsEditing] = useState(true);
  const [edu, setEdu] = useState({
    school: "",
    study: "",
    date: ""
  });

  const handleChange = (e) => {
    setEdu({ ...edu, [e.target.name]: e.target.value });
  };

  return (
    <div className="section">
      <h2>Education</h2>
      {isEditing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsEditing(false);
          }}
        >
          <input
            type="text"
            name="school"
            placeholder="School Name"
            value={edu.school}
            onChange={handleChange}
          />
          <input
            type="text"
            name="study"
            placeholder="Title of Study"
            value={edu.study}
            onChange={handleChange}
          />
          <input
            type="text"
            name="date"
            placeholder="Date of Study"
            value={edu.date}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p><strong>School:</strong> {edu.school}</p>
          <p><strong>Study:</strong> {edu.study}</p>
          <p><strong>Date:</strong> {edu.date}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}
