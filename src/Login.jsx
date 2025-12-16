import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log(name, password);
  };
  return (
    <div>
      <div>
        <input
          type="text"
          name=""
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          name=""
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div>
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}
