import Header from "./components/Header.jsx";
import Scores from "./components/Scores.jsx";
import {
  HTML_RESULTS,
  JAVA_RESULTS,
  PYTHON_RESULTS,
  ENGLISH_RESULTS,
} from "./data.js";

function App() {
  const batchName = "CADT batch 2026";

  return (
    <>
      <Header batchName={batchName} />

      <main className="scores-container">
        <Scores courseName="HTML" courseResults={HTML_RESULTS} />
        <Scores courseName="JAVA" courseResults={JAVA_RESULTS} />
        <Scores courseName="PYTHON" courseResults={PYTHON_RESULTS} />
        <Scores courseName="ENGLISH" courseResults={ENGLISH_RESULTS} />
      </main>
    </>
  );
}

export default App;
