import { useState } from "react";
import Password from "./components/Password";
import StrengthBar from "./components/StrengthBar";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");

  return (
    <div className="container">
  <h2 className="title">Password Strength Meter</h2>

  <div className="field">
    <Password password={password} setPassword={setPassword} />
    <StrengthBar password={password} />
  </div>
</div>
  );
}

export default App;