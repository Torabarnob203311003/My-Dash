import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Reset Password</h2>
      <input placeholder="New Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Reset</button>
    </form>
  );
}
