import React, { useState } from "react";
import html2canvas from "html2canvas";
import "./App.css";
import dutyTable from "./hs_code_duty_table.json"; // HS Code duties JSON

function App() {
  const [carMaker, setCarMaker] = useState("");
  const [carName, setCarName] = useState("");
  const [carGrade, setCarGrade] = useState("");
  const [ManufacturingYear, setManufacturingYear] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("GBP");
  const [exchangeRate, setExchangeRate] = useState(120);
  const [country, setCountry] = useState("UK");
  const [engineCC, setEngineCC] = useState("");
  const [fuel, setFuel] = useState("Petrol");
  const [condition, setCondition] = useState("Brand New");
  const [vehicleType, setVehicleType] = useState("Sedan"); // ✅ NEW state
  const [freight, setFreight] = useState(0);
  const [calculatedDuty, setCalculatedDuty] = useState(null);

  // Local tax rates per country
  const localTaxRates = {
    UK: 0.20,
    Germany: 0.19,
    USA: 0.0725,
    Australia: 0.10,
    Spain: 0.21,
    "South Africa": 0.15,
    Japan: 0.10,
    China: 0.13,
  };

  // Duty calculation logic
  const calculateDuty = () => {
    if (!price || !engineCC || !fuel || !country || !vehicleType || !ManufacturingYear) {
      alert("Please fill all required fields");
      return;
    }

    let baseValue = parseFloat(price);

    // Deduct local tax
    if (localTaxRates[country]) {
      baseValue = baseValue - baseValue * localTaxRates[country];
    }

    // Convert to BDT
    let valueBDT = baseValue * exchangeRate;

    // Add Freight
    valueBDT += parseFloat(freight);

    // Add Insurance (1%)
    valueBDT += valueBDT * 0.01;

    // Add Landing Charge (1%)
    valueBDT += valueBDT * 0.01;

    // Find TTI from HS Code Duty Table
    const dutyInfo = dutyTable.find(
      (entry) =>
        entry.vehicleType === vehicleType &&
        entry.fuelType === fuel &&
        entry.condition === condition &&
        parseInt(engineCC) >= entry.minCC &&
        (entry.maxCC === 0 || parseInt(engineCC) <= entry.maxCC) // ✅ maxCC=0 → Infinity
    );

    if (!dutyInfo) {
      alert("No matching duty rate found in HS Code table.");
      return;
    }

    const ttiRate = dutyInfo.dutyRate / 100;
    const duty = valueBDT * ttiRate;

    setCalculatedDuty(duty.toFixed(2));
  };

  // Download result as image
  const downloadAsImage = () => {
    const element = document.getElementById("duty-result");
    html2canvas(element).then((canvas) => {
      const link = document.createElement("a");
      link.download = "custom-duty-result.png";
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div className="app">
      <div className="calculator-container">
        <img src="aecl.png" alt="logo" className="logo" />
        <h2>Ahamed Enterprise C&F Co. Ltd.</h2>
        <p>📞 +8801819319229, +8801961610029 </p>
        <p>email: starautomobiles08@gmail.com, aecl.ctg@gmail.com </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            calculateDuty();
          }}
        >
          {/* Car Maker Dropdown */}
          <select
            value={carMaker}
            onChange={(e) => setCarMaker(e.target.value)}
          >
            <option value="">Select Car Brand</option>
            {[
              "Toyota",
              "Nissan",
              "Honda",
              "Suzuki",
              "Mitsubishi",
              "BYD",
              "Jetour",
              "Haval",
              "Chery",
              "MG",
              "Mercedes Benz",
              "BMW",
              "Land Rover",
              "Volvo",
              "Cupra",
              "Ferrari",
              "Porsche",
              "Subaru",
              "Audi",
              "Rolls Royce",
            ].map((brand) => (
              <option key={brand}>{brand}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Car Name (e.g., Highlander)"
            value={carName}
            onChange={(e) => setCarName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Car Package (e.g., XSE)"
            value={carGrade}
            onChange={(e) => setCarGrade(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price (foreign currency)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          {/* Manufacturing Year Dropdown */} 
          <select
            value={ManufacturingYear}
            onChange={(e) => setManufacturingYear(e.target.value)}
          >
            <option>2020</option>
            <option>2021</option>
            <option>2022</option>
            <option>2023</option>
            <option>2024</option>
            <option>2025</option>
            <option>2026</option>
            <option>2027</option>
            <option>2028</option>
            <option>2029</option>
            <option>2030</option>
            <option>2031</option>
            <option>2032</option>
          </select>

          {/* Currency Dropdown */}
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option>GBP</option>
            <option>EUR</option>
            <option>USD</option>
            <option>JPY</option>
            <option>AUD</option>
          </select>

          {/* Exchange Rate Dropdown */}
          <select
            value={exchangeRate}
            onChange={(e) => setExchangeRate(e.target.value)}
          >
            {[...Array(201).keys()].slice(50).map((rate) => (
              <option key={rate} value={rate}>
                {rate}
              </option>
            ))}
          </select>

          {/* Country Dropdown */}
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option>UK</option>
            <option>Germany</option>
            <option>USA</option>
            <option>Australia</option>
            <option>Spain</option>
            <option>South Africa</option>
            <option>Japan</option>
            <option>China</option>
          </select>

          {/* ✅ Vehicle Type Dropdown */}
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
          >
            <option>Sedan</option>
            <option>SUV</option>
            <option>MPV</option>
            <option>Pickup</option>
            <option>Ambulance</option>
            <option>Dumper</option>
            <option>Freezer Van</option>
            <option>Truck</option>
            <option>Others</option>
          </select>

          {/* Engine CC Dropdown */}
          <select
            value={engineCC}
            onChange={(e) => setEngineCC(e.target.value)}
          >
            <option value="">Select CC</option>
            <option>800</option>
            <option>1000</option>
            <option>1300</option>
            <option>1500</option>
            <option>1600</option>
            <option>1800</option>
            <option>2000</option>
            <option>2400</option>
            <option>2500</option>
            <option>3000</option>
            <option>3300</option>
            <option>3500</option>
            <option>4000</option>
            <option>4500</option>
            <option>5000</option>
          </select>

          {/* Fuel Type Dropdown */}
          <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Petrol Hybrid (Mild/Plugin)</option>
            <option>Diesel Hybrid (Mild/Plugin)</option>
            <option>Electric</option>
          </select>

          {/* Car Condition Dropdown */}
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
          >
            <option>Brand New</option>
            <option>Reconditioned</option>
          </select>

          <input
            type="number"
            placeholder="Freight Value"
            value={freight}
            onChange={(e) => setFreight(e.target.value)}
          />

          <button type="submit">Calculate Duty</button>
        </form>

{calculatedDuty && (
  <div>
    <div
      id="duty-result"
      className="result-box"
      style={{
        textAlign: "center",
        padding: "20px",
        backgroundColor: "#fff",
        border: "1px solid #ccc",
        borderRadius: "10px"
      }}
    >
      {/* Logo */}
      <img
        src="aecl.png"
        alt="logo"
        style={{ height: "80px", marginBottom: "10px" }}
      />

      {/* Company Info */}
      <h2 style={{ margin: "5px 0", fontSize: "20px" }}>
        Ahamed Enterprise C&F Co. Ltd.
      </h2>
      <p style={{ margin: "3px 0" }}>📞 +8801819319229, +8801961610029</p>
      <p style={{ margin: "3px 0" }}>
        ✉️ starautomobiles08@gmail.com, aecl.ctg@gmail.com
      </p>
      <hr style={{ margin: "15px 0" }} />

      {/* Duty Result */}
      <h3 style={{ fontWeight: "bold" }}>
        Dear Client, the custom duty of {carMaker} {carName} {carGrade}{" "}
        {fuel} {engineCC} CC is{" "}
        <span style={{ color: "red" }}>{calculatedDuty} BDT</span>
      </h3>
    </div>

    {/* ✅ Download Button (excluded from image) */}
    <button
      onClick={downloadAsImage}
      className="download-btn"
      style={{ marginTop: "15px", backgroundColor: "green", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px", fontWeight: "bold" }}
    >
      Download as Image
    </button>
  </div>
)}


      </div>
    </div>
  );
}

export default App;
