<?php
$orderId = $_GET['order_id'] ?? 1;
$apiUrl = "http://localhost:3000/orders";

$ch = curl_init("$apiUrl/$orderId");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
curl_close($ch);

$order = json_decode($response, true);
?>
<html>
  <body>
    <h1>Order Summary</h1>
    <?php if ($order) { ?>
      <p>Order ID: <?= $order['order_id'] ?></p>
      <p>Amount: <?= $order['amount'] ?></p>
      <p>Date: <?= $order['created_at'] ?></p>
    <?php } else { ?>
      <p>Order not found.</p>
    <?php } ?>
  </body>
</html>
