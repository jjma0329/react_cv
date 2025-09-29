import { useState } from "react";
import "../styles/GeneralInfo.css";

export default function GeneralInfo() {
    const [isEditing, setIsEditing] = useState(true);
    const [info, setInfo] = useState({
        name: '',
        email:'',
        phone: ''
    });

    const handleChange = (e) => {
        setInfo({ ...info, [e.target.name]: e.target.value});
    };

    return (
    <div className="section">
      <h2>General Information</h2>
      {isEditing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsEditing(false);
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={info.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={info.email}
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={info.phone}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p><strong>Name:</strong> {info.name}</p>
          <p><strong>Email:</strong> {info.email}</p>
          <p><strong>Phone:</strong> {info.phone}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );

}