import EmployeeGrid from "./Components/EmployeeGrid";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Employee Dashboard</h2>
      <p style={{ color: "#666" }}>
        Client-side AG Grid dashboard using provided dataset
      </p>

      <EmployeeGrid />
    </div>
  );
}

export default App;
