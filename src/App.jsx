import './App.css'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

function App() {
  const [principal, setPrincipal] = useState("");
  const [interest, setInterest] = useState("");
  const [year, setYear] = useState("");

  const [isPrincipal, setIsPrincipal] = useState(true);
  const [isInterest, setIsInterest] = useState(true);
  const [isYear, setIsYear] = useState(true);
  const [totalInterest, setTotalInterest] = useState(0);

  const validate = (e) => {
    const { name, value } = e.target;
    const regex = /^[0-9]*$/; // Proper regex

    if (regex.test(value)) {
      if (name === "principal") {
        setPrincipal(value);
        setIsPrincipal(true);
      } else if (name === "interest") {
        setInterest(value);
        setIsInterest(true);
      } else {
        setYear(value);
        setIsYear(true);
      }
    } else {
      if (name === "principal") setIsPrincipal(false);
      if (name === "interest") setIsInterest(false);
      if (name === "year") setIsYear(false);
    }
  };

  const handleReset = () => {
    setPrincipal("");
    setInterest("");
    setYear("");
    setIsPrincipal(true);
    setIsInterest(true);
    setIsYear(true);
    setTotalInterest(0);
  };

  const handleCalculate = () => {
    if (principal && interest && year) {
      const result = (Number(principal) * Number(interest) * Number(year)) / 100;
      setTotalInterest(result);
    } else {
      setTotalInterest(0);
      alert("Please fill all fields correctly!");
    }
  };

  return (
    <>
      <div className="bg-dark d-flex justify-content-center align-items-center" style={{ width: "100%", height: "100vh" }}>
        <div className="bg-light p-5 rounded m-4" style={{ maxWidth: "500px", width: "100%" }}>
          <h1>Simple Interest Calculator</h1>
          <p>Calculate your simple interest easily</p>

          {/* Display Box */}
          <div className="bg-warning p-3 mt-4 d-flex flex-column rounded text-center">
            <h1>₹ {totalInterest}</h1>
            <p>Total Simple Interest</p>
          </div>

          {/* Input Fields */}
          <div className="my-3">
            <TextField
              value={principal}
              onChange={validate}
              name="principal"
              className="w-100"
              label="₹ Principal Amount"
              variant="outlined"
            />
            {!isPrincipal && <p className="text-danger">*Invalid input of Principal</p>}
          </div>

          <div className="my-3">
            <TextField
              value={interest}
              onChange={validate}
              name="interest"
              className="w-100"
              label="Rate of Interest (p.a)%"
              variant="outlined"
            />
            {!isInterest && <p className="text-danger">*Invalid input of Interest</p>}
          </div>

          <div className="my-3">
            <TextField
              value={year}
              onChange={validate}
              name="year"
              className="w-100"
              label="Time Period (Yr)"
              variant="outlined"
            />
            {!isYear && <p className="text-danger">*Invalid input of Year</p>}
          </div>

          {/* Buttons */}
          <div className="mt-3 d-flex justify-content-around p-3">
            <Button onClick={handleReset} variant="outlined" size="large">Reset</Button>
            <Button onClick={handleCalculate} variant="contained" size="large">Calculate</Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
