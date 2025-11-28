import { useState } from "react";

function App() {
  const fruits = ["Apple", "Banana", "Orange", "Grapes", "Mango", "Pineapple"];

  const [search, setSearch] = useState("");

  const filtered = fruits.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Live Search Filter</h1>

      <input
        type="text"
        placeholder="Search fruits..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "5px",
          marginBottom: "20px"
        }}
      />

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filtered.map((item, index) => (
          <li key={index} style={{ fontSize: "20px", margin: "5px" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
