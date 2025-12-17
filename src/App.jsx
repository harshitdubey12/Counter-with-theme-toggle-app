import { useState } from "react";

function App(){
  const [count,setCount] = useState(0);
  const [dark,setDark] = useState(false);
  return(
    <div style={{
        backgroundColor: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center"
      }}>
      <p>------------------------------</p>
      <h1>Counter App</h1>
      <p>------------------------------</p>

      <h2>Count: {count}</h2>
      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={()=>setCount(count-1)}>-</button>
      <button onClick={()=>setCount(0)}>Reset</button>
      <p>Theme: {dark ? "Dark" : "Light" }</p>
      <button onClick={()=>setDark(!dark)}>Toggle Theme</button>
    </div>
  );
  
}
export default App;