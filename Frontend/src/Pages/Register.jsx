import { useState } from "react";
import API from "../services/api";

function Register() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const register = async () => {

    try {

      await API.post("/auth/register", {
        name,
        email,
        password
      });

      alert("Registered Successfully");

    } catch(err) {

      alert("Registration Failed");

    }

  };

  return (
    <div className="p-10">

      <h1 className="text-3xl mb-5">
        Register
      </h1>

      <input
        placeholder="Name"
        className="border p-2 block mb-3"
        onChange={(e)=>setName(e.target.value)}
      />

      <input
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
        onClick={register}
        className="bg-green-500 text-white p-2"
      >
        Register
      </button>

    </div>
  );
}

export default Register;