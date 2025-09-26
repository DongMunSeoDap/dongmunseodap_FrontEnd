import React from "react";

function App() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#7CCF00", fontSize: "3rem", textAlign: "center" }}>
        🎨 동문서답 색상 팔레트
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        <div
          style={{
            backgroundColor: "#7CCF00",
            color: "white",
            padding: "30px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2>🟢 Lime Color</h2>
          <p>색상 코드: #7CCF00</p>
          <p>밝고 활기찬 라임 그린!</p>
        </div>

        <div
          style={{
            backgroundColor: "#00C950",
            color: "white",
            padding: "30px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2>🌿 Green Color</h2>
          <p>색상 코드: #00C950</p>
          <p>자연스럽고 안정된 그린!</p>
        </div>

        <div
          style={{
            backgroundColor: "#737373",
            color: "white",
            padding: "30px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          <h2>⚫ Neutral Color</h2>
          <p>색상 코드: #737373</p>
          <p>깔끔하고 전문적인 그레이!</p>
        </div>
      </div>
    </div>
  );
}

export default App;
