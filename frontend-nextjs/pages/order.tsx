import { useState } from 'react';
import axios from 'axios';

export default function OrderPage() {
  const [amount, setAmount] = useState('');

  const createOrder = async () => {
    const token = localStorage.getItem('token');
    const finalAmount = Number(amount); 
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders`, { amount: finalAmount }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert('Order created!');
    window.location.href = '/history';
  };

  return (
    <div>
      <h1>Create Order</h1>
      <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount" />
      <button onClick={createOrder}>Place Order</button>
    </div>
  );
}
