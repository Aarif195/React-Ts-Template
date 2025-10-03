import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Spinner2 from "../components/Spinner2";

const Signup = () => {
  const { signupUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signupUser(email, password);
      console.log("Signup successful!");
    } catch (err) {
      console.error("Signup failed", err);
    }finally {
    setLoading(false);
  }
  }

  return (
    <form onSubmit={handleSignup}>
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
        {loading && <Spinner2 />}
        {loading ? "Loading..." : "Sign up"}
      </button>
    </form>
  );
};

export default Signup;
