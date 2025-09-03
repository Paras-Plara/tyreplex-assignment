import { useEffect, useState } from 'react';
import axios from 'axios';

type Order = { order_id: number; amount: number; created_at: string };

export default function History() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token') || '';
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    };
    fetchOrders();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Order History</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {orders.map((o) => (
          <li key={o.order_id} style={{ marginBottom: "10px" }}>
            <a
              href={`http://localhost:8080/order_summary.php?order_id=${o.order_id}`}
              style={{ textDecoration: "none", color: "blue" }}
            >
              Order #{o.order_id} – ₹{o.amount}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
