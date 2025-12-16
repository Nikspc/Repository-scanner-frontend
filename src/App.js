import { useState } from "react";
import axios from "axios";

export default function App() {
  const [username, setUsername] = useState("");
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);

  const scanUser = async () => {
    if (!username) return alert("Enter a GitHub username!");

    setLoading(true);
    setReport([]);

    try {
      const res = await axios.get(`http://localhost:5000/api/scan/${username}`);

      setReport(res.data.data || []);
    } catch (err) {
      alert("Error scanning user");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>GitHub Risk Scanner</h1>

      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <button
        onClick={scanUser}
        style={{
          padding: "10px 20px",
          marginLeft: "10px",
          cursor: "pointer",
        }}
      >
        Scan
      </button>

      {loading && <p>Scanning...</p>}

      {report.length > 0 && (
        <table
          border="1"
          cellPadding="10"
          style={{ marginTop: "20px", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Repository Name</th>
              <th>Issue</th>
              <th>Severity</th>
            </tr>
          </thead>
          <tbody>
            {report.map((repo, index) =>
              repo.issues.length > 0 ? (
                repo.issues.map((i, j) => (
                  <tr key={`${index}-${j}`}>
                    <td>{repo.repoName}</td>
                    <td>{i.issue}</td>
                    <td>{i.severity}</td>
                  </tr>
                ))
              ) : (
                <tr key={index}>
                  <td>{repo.repoName}</td>
                  <td>No Issues Found</td>
                  <td>—</td>
                </tr>
              )
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
