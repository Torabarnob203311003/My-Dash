import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

 function OTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/reset-password");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Enter OTP</h2>
      <input placeholder="OTP" value={otp} onChange={e => setOtp(e.target.value)} />
      <button type="submit">Verify OTP</button>
    </form>
  );
}
export default OTP;