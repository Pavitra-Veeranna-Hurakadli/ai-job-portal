import { useState } from "react";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login Successful");

    } catch (err) {

      alert("Login Failed");

    }

  };

  return (
    <div className="p-10">

      <h1 className="text-3xl mb-5">
        Login
      </h1>

      <input
        type="email"
        placeholder="Email"
        className="border p-2 block mb-3"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 block mb-3"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white p-2"
      >
        Login
      </button>

    </div>
  );
}

export default Login;