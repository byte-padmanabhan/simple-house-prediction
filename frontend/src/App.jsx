import React, { useState } from "react";
import axios from "axios";

function App() {
  const [features, setFeatures] = useState({
    CRIM: "",
    ZN: "",
    INDUS: "",
    CHAS: "",
    NOX: "",
    RM: "",
    AGE: "",
    DIS: "",
    RAD: "",
    TAX: "",
    PTRATIO: "",
    B: "",
    LSTAT: "",
  });

  const [prediction, setPrediction] = useState(null);

  const handleChange = (e) => {
    setFeatures({ ...features, [e.target.name]: e.target.value });
  };

  const handlePredict = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", {
        features: Object.values(features).map(Number), // convert all to numbers
      });
      setPrediction(res.data.prediction.toFixed(2));
    } catch (err) {
      console.error(err);
      alert("Prediction failed");
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", textAlign: "center" }}>
      <h1>🏠 House Price Predictor</h1>

      {Object.keys(features).map((key) => (
        <div key={key} style={{ marginBottom: "10px" }}>
          <input
            type="number"
            step="any"
            name={key}
            value={features[key]}
            onChange={handleChange}
            placeholder={key}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
      ))}

      <button
        onClick={handlePredict}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Predict Price
      </button>

      {prediction && (
        <h2 style={{ marginTop: 20 }}>
          💰 Predicted Price: ${prediction}
        </h2>
      )}
    </div>
  );
}

export default App;
