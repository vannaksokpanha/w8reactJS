import React, { useState } from "react";
function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [A, setA] = useState("");
  const [B, setB] = useState("");
  const [result, setresult] = useState("");
  const [error,seterror] = useState(false);
  const onA = (AA) => {
    setA(AA.target.value);
  }
  const onB = (BB) => {
    setB(BB.target.value);
  }
  function Calculator(){
    const numA = Number(A);
    const numB = Number(B);
    if (isNaN(numA || numB)){
      setresult("Please enter number");
      seterror(true);
    }
    else { setresult(`${numA+numB}`);
      seterror(false);
    }
  }
  /* You will need some function to handle the key pressed and button events */

  return (  
    <main>
      <h1>Calculator</h1>

      <label >A =</label>
      <input onKeyUp={onA}
      
      type="text"
      value={A} 
      onChange={onA}/>

      <label>B =</label>
      <input onKeyUp={onB} 
      value={B}
      type="text"
      onChange={onB}/>

      <label >A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input  value={result}
      style={{ color: error ? "red" : "black" }}/>
      <button onClick={Calculator}>Compute</button>
    </main>
  );
}

export default App;
