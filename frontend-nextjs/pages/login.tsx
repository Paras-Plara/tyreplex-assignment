import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');

  const sendOtp = async () => {
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/send-otp`, { mobile });
    alert('OTP logged in backend console');
  };

  const verifyOtp = async () => {
    const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/verify-otp`, { mobile, otp });
    localStorage.setItem('token', res.data.token);
    window.location.href = '/order';
  };

  return (
    <div>
      <h1>Login</h1>

      <div style={{ marginBottom: "10px" }}>
        <input
          value={mobile}
          onChange={e => setMobile(e.target.value)}
          placeholder="Mobile"
          style={{ marginRight: "10px" }}
        />
        <button onClick={sendOtp}>Send OTP</button>
      </div>

      <div>
        <input
          value={otp}
          onChange={e => setOtp(e.target.value)}
          placeholder="Enter OTP"
          style={{ marginRight: "10px" }}
        />
        <button onClick={verifyOtp}>Verify OTP</button>
      </div>
    </div>

  );
}
