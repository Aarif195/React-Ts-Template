import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";

const Login = () => {
  const { loginUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await loginUser(email, password);
      console.log("Logged in successfully!");
      // navigate("/");
    } catch (err) {
      console.error("Login failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="disabled:opacity-50" type="submit" disabled={loading}>
        {loading && <Spinner />}
        {loading ? "Loading..." : "Login"}
      </button>
    </form>
  );

  // return (
  //   <form onSubmit={handleSubmit}>
  //     <input placeholder="Email" />
  //     <input placeholder="Password" />
  //     <button className="disabled:opacity-50" type="submit" disabled={loading}>
  //       {loading && <Spinner />}
  //       {loading ? "Loading..." : "Login"}
  //     </button>
  //   </form>
  // );
};

export default Login;
