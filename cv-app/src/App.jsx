import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import "./index.css";

export default function App() {
  return (
    <div className="App">
      <h1>My CV</h1>
      <GeneralInfo />
      <Education />
      <Experience />
    </div>
  );
}
