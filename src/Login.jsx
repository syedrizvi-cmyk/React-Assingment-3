import { useContext, useState } from "react";
import { UserContext } from "./UserContext";

function Login() {
  const { login } = useContext(UserContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleLogin() {
    login(name, email);
  }

  return (
    <>
      <h2>Login</h2>

      <input
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </>
  );
}

export default Login;
